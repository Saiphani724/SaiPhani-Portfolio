import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { sceneState } from "./state.js";
import { themeState } from "./themes.js";
import { interests } from "./data.js";

// ~120 nodes morph between three formations, each a picture of real work:
// 0 a neural net whose outputs are my interests, 1 multi-region rolling deployment, 2 agent + MCP tools.
const N = 120;
const INTERESTS = interests.map((i) => i.title);
const NET = [6, 10, 12, INTERESTS.length];
const TOOLS = ["logs", "alarms", "code diff", "knowledge base", "SQL", "deploy", "metrics", "tickets"];
const REGIONS = 5;
const HOSTS = 16;
const PACKETS = 30;
// Interest ring: a tall ellipse so it fits beside the hero text.
const RX = 3.1; // wider ring in the geometry itself, so nodes stay round
const RY = 3.1;
const LABEL_HALF = 1.05; // approx half-width of the longest label, in world units

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function blank() {
  return {
    pos: new Float32Array(N * 3),
    size: new Float32Array(N),
    kind: new Uint8Array(N),
    meta: new Int16Array(N).fill(-1), // net: layer, infra: region*HOSTS+host, agents: tool #
    tag: new Int16Array(N).fill(-1), // net: interest index for output nodes
    edges: [],
    labels: [],
  };
}

const at = (f, i) => [f.pos[i * 3], f.pos[i * 3 + 1], f.pos[i * 3 + 2]];
function put(f, i, x, y, z, s, k, m = -1) {
  f.pos.set([x, y, z], i * 3);
  f.size[i] = s;
  f.kind[i] = k;
  f.meta[i] = m;
}

function buildInterests() {
  const f = blank();
  const r = rng(9);
  const L = NET.length;
  const ids = [];
  let i = 0;
  // Hidden layers form a compact core; the interests sit on a wide ellipse facing the
  // camera so their labels spread around the whole scene.
  NET.forEach((count, l) => {
    const out = l === L - 1;
    const x = -1 + (l * 2) / (L - 2);
    const rad = 0.15 + count * 0.07;
    const layer = [];
    for (let j = 0; j < count; j++) {
      const a = (j / count) * Math.PI * 2 + (out ? Math.PI / count : 0);
      if (out) {
        const px = Math.sin(a) * RX;
        const py = Math.cos(a) * RY;
        put(f, i, px, py, -0.4, 0.16, 1, l);
        f.tag[i] = j;
        f.labels.push({ text: INTERESTS[j], pos: [px * 1.13, py * 1.13 + (py >= 0 ? 0.28 : -0.28), -0.4], interest: j, node: i });
      } else {
        put(f, i, x, Math.cos(a) * rad, Math.sin(a) * rad, 0.08, 0, l);
      }
      layer.push(i++);
    }
    ids.push(layer);
  });
  for (let l = 0; l < L - 1; l++) for (const a of ids[l]) for (const b of ids[l + 1]) f.edges.push([a, b]);
  for (; i < N; i++) put(f, i, (r() - 0.5) * 11, (r() - 0.5) * 6, (r() - 0.5) * 6, 0.025, 2);
  return f;
}

function buildInfra() {
  const f = blank();
  put(f, 0, 0, 0, 0, 0.28, 0);
  f.labels.push({ text: "control plane", pos: [0, -0.62, 0], node: 0 });
  for (let k = 0; k < REGIONS; k++) {
    const a = (k / REGIONS) * Math.PI * 2 + 0.3;
    const hub = 1 + k;
    put(f, hub, Math.cos(a) * 1.9, 0, Math.sin(a) * 1.9, 0.11, 1, k);
    f.edges.push([0, hub]);
    const c = new THREE.Vector3(Math.cos(a) * 3.3, 0, Math.sin(a) * 3.3);
    const tan = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
    for (let h = 0; h < HOSTS; h++) {
      const gx = h % 4;
      const gy = Math.floor(h / 4);
      const p = c.clone().addScaledVector(tan, (gx - 1.5) * 0.34).add(new THREE.Vector3(0, (1.5 - gy) * 0.34, 0));
      const i = 1 + REGIONS + k * HOSTS + h;
      put(f, i, p.x, p.y, p.z, 0.08, 3, k * HOSTS + h);
      f.edges.push([hub, i]);
    }
    f.labels.push({ text: `region ${k + 1}`, pos: [c.x * 1.12, 0.95, c.z * 1.12], node: hub });
  }
  const start = 1 + REGIONS + REGIONS * HOSTS;
  const Q = N - start;
  for (let i = start; i < N; i++) {
    const a = ((i - start) / Q) * Math.PI * 2;
    put(f, i, Math.cos(a) * 1.05, Math.sin(a * 3) * 0.06, Math.sin(a) * 1.05, 0.035, 4);
  }
  f.labels.push({ text: "queue", pos: [0, 0.32, 1.25], node: start });
  return f;
}

function buildAgents() {
  const f = blank();
  const r = rng(3);
  put(f, 0, 0, 0, 0, 0.36, 0);
  f.labels.push({ text: "agent", pos: [0, -0.7, 0], node: 0 });
  TOOLS.forEach((name, j) => {
    const a = (j / TOOLS.length) * Math.PI * 2;
    const i = j + 1;
    put(f, i, Math.cos(a) * 2.6, Math.sin(a * 2) * 0.7, Math.sin(a) * 2.6, 0.14, 1, j);
    f.edges.push([0, i]);
    const [x, y, z] = at(f, i);
    f.labels.push({ text: name, pos: [x * 1.16, y + 0.32, z * 1.16], node: i });
  });
  const start = TOOLS.length + 1;
  const M = N - start;
  const a3 = new THREE.Vector3();
  const b3 = new THREE.Vector3();
  for (let i = start; i < N; i++) {
    const k = i - start;
    const y = 1 - ((k + 0.5) / M) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = k * 2.39996;
    const R = 4 + r() * 0.7;
    put(f, i, Math.cos(th) * rad * R, y * R * 0.75, Math.sin(th) * rad * R, 0.035, 2);
    if (r() < 0.35) {
      let best = 1;
      let bd = Infinity;
      for (let t = 1; t <= TOOLS.length; t++) {
        const d = a3.set(...at(f, t)).distanceTo(b3.set(...at(f, i)));
        if (d < bd) [bd, best] = [d, t];
      }
      f.edges.push([best, i]);
    }
  }
  return f;
}

const C = (h) => new THREE.Color(h);
const WHITE = C("#ffffff");
function makePal(th) {
  const h = th.h.map(C);
  const slate = C("#475569");
  return [
    { k: [h[0].clone().multiplyScalar(0.5), h[0].clone().multiplyScalar(0.7), slate], hot: h[0].clone().lerp(WHITE, 0.55), line: h[0], lineOp: 0.1, pkt: h[0].clone().lerp(WHITE, 0.7) },
    { k: [h[1], C(th.accent), slate, C("#334155"), C(th.accent2)], lit: h[1], line: h[1], lineOp: 0.2, pkt: h[1].clone().lerp(WHITE, 0.6) },
    { k: [h[2], h[2].clone().lerp(WHITE, 0.45), slate], line: h[2], lineOp: 0.32, pkt: h[2].clone().lerp(WHITE, 0.8) },
  ];
}
const wrap = (a) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;

function World() {
  const F = useMemo(() => [buildInterests(), buildInfra(), buildAgents()], []);
  const group = useRef();
  const mesh = useRef();
  const lineMats = [useRef(), useRef(), useRef()];
  const pktMats = [useRef(), useRef(), useRef()];
  const labels = useRef({});
  const pal = useRef({ v: -1, p: null });

  const cur = useMemo(
    () => ({ pos: F[0].pos.slice(), size: F[0].size.slice(), col: new Float32Array(N * 3).fill(0.3), w: [1, 0, 0] }),
    [F]
  );
  const tmp = useMemo(() => ({ o: new THREE.Object3D(), c: new THREE.Color(), c2: new THREE.Color() }), []);

  const edgeGeos = useMemo(
    () =>
      F.map((f) => {
        const arr = new Float32Array(f.edges.length * 6);
        f.edges.forEach(([a, b], k) => {
          arr.set(at(f, a), k * 6);
          arr.set(at(f, b), k * 6 + 3);
        });
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
        return g;
      }),
    [F]
  );

  const packets = useMemo(
    () =>
      F.map((f, fi) => {
        const r = rng(20 + fi);
        return Array.from({ length: PACKETS }, () => ({ e: Math.floor(r() * f.edges.length), t: r(), v: 0.3 + r() * 0.5 }));
      }),
    [F]
  );
  const pktGeos = useMemo(
    () =>
      F.map(() => {
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(PACKETS * 3), 3));
        return g;
      }),
    [F]
  );

  // Agents send most packets between the hub and its tools; other scenes use any edge.
  const pickEdge = (k) => (k === 2 && Math.random() < 0.7 ? Math.floor(Math.random() * TOOLS.length) : Math.floor(Math.random() * F[k].edges.length));

  useLayoutEffect(() => {
    for (let i = 0; i < N; i++) mesh.current.setColorAt(i, tmp.c.setRGB(0.3, 0.3, 0.3));
    mesh.current.instanceColor.needsUpdate = true;
  }, [tmp]);

  useFrame((state, rawDt) => {
    if (pal.current.v !== themeState.v) {
      pal.current = { v: themeState.v, p: makePal(themeState.theme) };
      pal.current.p.forEach((p, k) => {
        lineMats[k].current.color.copy(p.line);
        pktMats[k].current.color.copy(p.pkt);
      });
    }
    const P = pal.current.p;
    const speed = reduced ? 0.2 : 1;
    const dt = Math.min(rawDt, 0.05) * speed;
    const t = state.clock.elapsedTime * speed;
    const A = sceneState.active;
    const f = F[A];
    const pa = P[A];

    // Interest network: a wave sweeps input -> output; each pass picks the next interest.
    const L = NET.length;
    const period = L + 1.5;
    const front = ((t * 0.7) % period) - 0.5;
    const chosen = Math.floor((t * 0.7) / period) % INTERESTS.length;
    const arrived = front >= L - 1.3;

    for (let k = 0; k < 3; k++) cur.w[k] += ((k === A ? 1 : 0) - cur.w[k]) * Math.min(1, dt * 2);

    for (let i = 0; i < N; i++) {
      const s = Math.min(1, dt * (2 + (i % 9) * 0.22));
      for (let d = 0; d < 3; d++) cur.pos[i * 3 + d] += (f.pos[i * 3 + d] - cur.pos[i * 3 + d]) * s;

      const kind = f.kind[i];
      const m = f.meta[i];
      let size = f.size[i];
      tmp.c.copy(pa.k[kind] || pa.k[0]);

      if (A === 0 && kind !== 2) {
        let I = Math.exp(-((m - front) ** 2) * 1.6);
        if (kind === 1) I = f.tag[i] === chosen ? (arrived ? 1 : I) : I * 0.2;
        tmp.c.lerp(pa.hot, I);
        size *= 1 + I * 0.55;
      } else if (A === 1 && kind === 3) {
        // Each region's rack fills host by host, staggered across regions: a rolling deployment.
        const region = Math.floor(m / HOSTS);
        const host = m % HOSTS;
        const p = ((t * 0.2 + region * 0.23) % 1.35) * HOSTS;
        tmp.c.lerp(pa.lit, host < p ? 0.85 : 0);
        size *= 1 + (Math.abs(host - p) < 1 ? 0.6 : 0);
      } else if (A === 2) {
        if (kind === 0) size *= 1 + Math.sin(t * 2) * 0.06;
        if (kind === 1) tmp.c.lerp(WHITE, 0.35 * (0.5 + 0.5 * Math.sin(t * 2.2 + m * 1.3)));
      }

      cur.size[i] += (size - cur.size[i]) * s;
      cur.col[i * 3] += (tmp.c.r - cur.col[i * 3]) * s;
      cur.col[i * 3 + 1] += (tmp.c.g - cur.col[i * 3 + 1]) * s;
      cur.col[i * 3 + 2] += (tmp.c.b - cur.col[i * 3 + 2]) * s;

      tmp.o.position.set(cur.pos[i * 3], cur.pos[i * 3 + 1], cur.pos[i * 3 + 2]);
      tmp.o.scale.setScalar(cur.size[i]);
      tmp.o.updateMatrix();
      mesh.current.setMatrixAt(i, tmp.o.matrix);
      mesh.current.setColorAt(i, tmp.c2.setRGB(cur.col[i * 3], cur.col[i * 3 + 1], cur.col[i * 3 + 2]));
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.instanceColor.needsUpdate = true;

    for (let k = 0; k < 3; k++) {
      const vis = cur.w[k] ** 3;
      lineMats[k].current.opacity = vis * P[k].lineOp;
      pktMats[k].current.opacity = vis;
      if (vis < 0.01) continue;
      const earr = edgeGeos[k].attributes.position.array;
      F[k].edges.forEach(([a, b], e) => {
        for (let d = 0; d < 3; d++) {
          earr[e * 6 + d] = cur.pos[a * 3 + d];
          earr[e * 6 + 3 + d] = cur.pos[b * 3 + d];
        }
      });
      edgeGeos[k].attributes.position.needsUpdate = true;
      const arr = pktGeos[k].attributes.position.array;
      const ff = F[k];
      packets[k].forEach((p, j) => {
        p.t += dt * p.v;
        if (p.t > 1) {
          p.t = 0;
          p.e = pickEdge(k);
        }
        const [a, b] = ff.edges[p.e];
        for (let d = 0; d < 3; d++) arr[j * 3 + d] = cur.pos[a * 3 + d] + (cur.pos[b * 3 + d] - cur.pos[a * 3 + d]) * p.t;
      });
      pktGeos[k].attributes.position.needsUpdate = true;
    }

    for (const { el, k, interest, grp, node, off } of Object.values(labels.current)) {
      if (grp && node != null) grp.position.set(cur.pos[node * 3] + off[0], cur.pos[node * 3 + 1] + off[1], cur.pos[node * 3 + 2] + off[2]);
      if (!el) continue;
      const hot = k === 0 && interest === chosen && arrived;
      el.style.opacity = String(cur.w[k] ** 5 * (k === 0 && !hot ? 0.6 : 1));
      el.classList.toggle("hot", hot);
    }

    // Placement. On wide screens at the top of the page, fit the interest ring into the space
    // right of the hero text (measured by App) so it never overlaps the name. Labels are
    // fixed-size DOM, so their width is budgeted separately from the scaled ring.
    const g = group.current;
    const wide = state.size.width / state.size.height > 1.1;
    const W = state.viewport.width / 2;
    let tx = A === 0 ? 1.7 : 2.4;
    let ts = 0.95;
    let sx = null;
    let ty = 0;
    if (wide && A === 0 && window.scrollY < window.innerHeight * 0.75) {
      const left = -W + 2 * W * sceneState.textRight;
      const right = W - 0.1;
      const avail = Math.max(0, right - left);
      // Width: use the free space (wider ring allowed). Height: stay clear of the fixed nav.
      sx = THREE.MathUtils.clamp((avail / 2 - LABEL_HALF - 0.15) / (RX * 1.13), 0.35, 1.1);
      const H = state.viewport.height / 2;
      ts = THREE.MathUtils.clamp((H - 1.0) / (RY * 1.12), 0.35, 1.1);
      ts = Math.min(ts, sx); // uniform scale: no squashing
      sx = ts;
      ty = -0.2;
      tx = left + 0.15 + RX * 1.13 * ts + LABEL_HALF;
    } else if (!wide) {
      tx = 0;
      ty = 0.9;
      ts = 0.6;
    }
    g.position.x += (tx - g.position.x) * dt * 3;
    g.position.y += (ty - g.position.y) * dt * 3;
    const tsx = sx ?? ts;
    g.scale.set(
      g.scale.x + (tsx - g.scale.x) * dt * 3,
      g.scale.y + (ts - g.scale.y) * dt * 3,
      g.scale.z + (Math.min(tsx, ts) - g.scale.z) * dt * 3
    );

    if (A === 0) {
      g.rotation.y = wrap(g.rotation.y);
      // Mostly face-on so the ring of interests stays readable; a slow sway keeps the depth visible.
      g.rotation.y += (Math.sin(t * 0.25) * 0.22 - g.rotation.y) * dt * 1.5;
    } else {
      g.rotation.y += dt * 0.12;
    }
    g.rotation.x += ((A === 1 ? 0.38 : 0.12) + state.pointer.y * 0.12 - g.rotation.x) * dt * 2;

    const cam = state.camera;
    cam.position.x += (state.pointer.x * 0.3 - cam.position.x) * dt * 2;
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[null, null, N]}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {edgeGeos.map((g, k) => (
        <lineSegments key={`l${k}`} geometry={g}>
          <lineBasicMaterial ref={lineMats[k]} transparent opacity={0} depthWrite={false} />
        </lineSegments>
      ))}
      {pktGeos.map((g, k) => (
        <points key={`p${k}`} geometry={g}>
          <pointsMaterial ref={pktMats[k]} size={0.11} sizeAttenuation transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
      ))}
      {F.map((f, k) =>
        f.labels.map((lb, j) => (
          <group
            key={`${k}-${j}`}
            position={lb.pos}
            ref={(grp) => {
              const e = (labels.current[`${k}-${j}`] ||= { k, interest: lb.interest });
              e.grp = grp;
              e.node = lb.node;
              if (lb.node != null) e.off = [0, 1, 2].map((d) => lb.pos[d] - f.pos[lb.node * 3 + d]);
            }}
          >
          <Html center portal={{ current: document.querySelector(".canvas") }} style={{ pointerEvents: "none" }}>
            <span
              className={`label3d s${k}`}
              style={{ opacity: 0 }}
              ref={(el) => {
                labels.current[`${k}-${j}`].el = el;
              }}
            >
              {lb.text}
            </span>
          </Html>
          </group>
        ))
      )}
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 1.1, 9.5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      eventSource={document.getElementById("root")}
      eventPrefix="client"
    >
      <World />
    </Canvas>
  );
}
