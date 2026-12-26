import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

// Scroll progress (0..1) is shared through a mutable ref to avoid React re-renders.
export const scroll = { y: 0 };

function Network({ count = 70, radius = 3.2 }) {
  const group = useRef();
  const { points, lines } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(radius * (0.6 + Math.random() * 0.5));
      pts.push(v);
    }
    const seg = [];
    for (let i = 0; i < count; i++)
      for (let j = i + 1; j < count; j++)
        if (pts[i].distanceTo(pts[j]) < 1.6) seg.push(pts[i], pts[j]);
    const pArr = new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]));
    const lGeo = new THREE.BufferGeometry().setFromPoints(seg);
    return { points: pArr, lines: lGeo };
  }, [count, radius]);

  useFrame((state, dt) => {
    const g = group.current;
    g.rotation.y += dt * 0.08;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.25 + scroll.y * 1.2, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, state.pointer.x * 0.15, 0.05);
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={points} count={points.length / 3} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#8be9fd" size={0.06} sizeAttenuation transparent opacity={0.9} />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#7c5cff" transparent opacity={0.25} />
      </lineSegments>
    </group>
  );
}

function Core() {
  const mesh = useRef();
  useFrame((state, dt) => {
    mesh.current.rotation.y += dt * 0.3;
    const s = 1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.03;
    mesh.current.scale.setScalar(s * (1 - scroll.y * 0.35));
  });
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.1, 24]} />
        <MeshDistortMaterial color="#5b3df5" emissive="#1b1066" roughness={0.15} metalness={0.8} distort={0.38} speed={1.6} />
      </mesh>
    </Float>
  );
}

function Rig() {
  useFrame((state) => {
    const cam = state.camera;
    const tx = state.pointer.x * 0.6;
    const ty = state.pointer.y * 0.4;
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, tx + Math.sin(scroll.y * Math.PI * 2) * 1.5, 0.04);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, ty - scroll.y * 1.5, 0.04);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, 7 + scroll.y * 3, 0.04);
    cam.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={60} color="#8be9fd" />
      <pointLight position={[-6, -3, 2]} intensity={50} color="#ff5cc8" />
      <Core />
      <Network />
      <Sparkles count={120} scale={14} size={2} speed={0.3} color="#ffffff" opacity={0.5} />
      <Rig />
    </Canvas>
  );
}
