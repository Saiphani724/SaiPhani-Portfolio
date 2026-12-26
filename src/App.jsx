import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { profile, stats, interests, experience, projects, projectCats, achievements, skills, education } from "./data.js";
import { sceneState, SCENES, SECTION_SCENE } from "./state.js";
import { THEMES, DEFAULT_THEME, applyTheme } from "./themes.js";

// Theme comes from ?theme=<id>, then the visitor's last pick, then the default.
function initialTheme() {
  const q = new URLSearchParams(window.location.search).get("theme");
  if (q && THEMES[q]) return q;
  const saved = localStorage.getItem("theme");
  return saved && THEMES[saved] ? saved : DEFAULT_THEME;
}
applyTheme(initialTheme());

const Scene = lazy(() => import("./Scene.jsx"));

const fade = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
};

function Section({ id, title, kicker, children }) {
  return (
    <section id={id} className="section">
      <motion.header {...fade}>
        <span className="kicker">{kicker}</span>
        <h2>{title}</h2>
      </motion.header>
      {children}
    </section>
  );
}

function Tilt({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => (ref.current.style.transform = "");
  return (
    <Tag ref={ref} className={`card ${className}`} onMouseMove={move} onMouseLeave={leave} {...rest}>
      {children}
    </Tag>
  );
}

function Settings({ theme, onPick }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    if (!open) return;
    const away = (e) => !root.current.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div className="settings" ref={root}>
      <AnimatePresence>
        {open && (
          <motion.div
            id="settings-panel"
            className="settings-panel"
            role="dialog"
            aria-label="Settings"
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <span className="kicker">Settings</span>
            <h4>Theme</h4>
            <div role="radiogroup" aria-label="Theme" className="theme-list">
              {Object.entries(THEMES).map(([id, th]) => (
                <button key={id} role="radio" aria-checked={theme === id} className={theme === id ? "on" : ""} onClick={() => onPick(id)}>
                  <i style={{ background: `linear-gradient(135deg, ${th.accent} 0 50%, ${th.accent2} 50% 100%)` }} />
                  <span>{th.name}</span>
                  {theme === id && <b aria-hidden="true">✓</b>}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button className="settings-btn" aria-label="Settings" aria-expanded={open} aria-controls="settings-panel" onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.3 7.3 0 0 0-1.7-1L15 3.5h-4L10.6 6a7.3 7.3 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.3 7.3 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.3 7.3 0 0 0 1.7-1l2.4 1 2-3.4zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)" />
        </svg>
      </button>
    </div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [cat, setCat] = useState("all");
  const shown = projects.filter((p) => cat === "all" || p.cat === cat);

  const [active, setActive] = useState(0);
  const [theme, setTheme] = useState(initialTheme);
  const pickTheme = (id) => {
    setTheme(id);
    applyTheme(id);
    localStorage.setItem("theme", id);
    const u = new URL(window.location.href);
    u.searchParams.set("theme", id);
    history.replaceState(null, "", u);
  };

  // Tell the 3D scene where the hero text ends so it never draws over the name.
  useEffect(() => {
    const measure = () => {
      const els = document.querySelectorAll(".who .kicker, .hero h1 em, .hero p, .cta > a:last-child");
      let right = 0;
      els.forEach((el) => (right = Math.max(right, el.getBoundingClientRect().right)));
      sceneState.textRight = right ? (right + 32) / window.innerWidth : 0.55;
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // The section crossing the middle of the viewport picks the 3D scene and background.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const s = SECTION_SCENE[e.target.id] ?? 0;
          sceneState.active = s;
          setActive(s);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="bg" aria-hidden="true">
        {SCENES.map((_, k) => (
          <i key={k} className={`s${k}`} style={{ opacity: active === k ? 1 : 0 }} />
        ))}
      </div>
      <div className="canvas" aria-hidden="true">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>
      <motion.div className="progress" style={{ scaleX: bar }} />

      <Settings theme={theme} onPick={pickTheme} />

      <aside className={`hud s${active}`} aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
            <strong>{SCENES[active].title}</strong>
            <p>{SCENES[active].text}</p>
          </motion.div>
        </AnimatePresence>
      </aside>

      <nav className="nav">
        <a href="#top" className="logo">PSP<span>.</span></a>
        <div>
          {[["interests", "Interests"], ["experience", "Experience"], ["projects", "Projects"], ["achievements", "Achievements"], ["education", "Education"], ["contact", "Contact"]].map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
          <a className="nav-resume" href={profile.resume} download>Resume ↓</a>
        </div>
      </nav>

      <main>
        <section id="top" className="hero">
          <motion.div {...fade} className="hero-text">
            <div className="who">
              <img src="/me.jpg" alt="Sai Phani" className="avatar" />
              <span className="kicker">{profile.role}</span>
            </div>
            <h1>
              Sai Phani
              <br />
              <em>Pallapothu</em>
            </h1>
            <p>{profile.tagline} Based in Seattle. MS in Computer Science from Stony Brook, ex-Microsoft.</p>
            <div className="cta">
              <a className="btn primary" href="#experience">See my work</a>
              <a className="btn" href={profile.resume} download>Download resume ↓</a>
              <a className="btn" href={`mailto:${profile.email}`}>Say hello</a>
            </div>
          </motion.div>
          <div className="hero-space" aria-hidden="true" />
          <div className="scrollhint">scroll</div>
        </section>

        <div className="stats">
          {stats.map((s) => (
            <motion.div key={s.label} {...fade}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </motion.div>
          ))}
        </div>

        <Section id="interests" kicker="01 / What I'm into" title="Interests">
          <div className="grid">
            {interests.map((it, i) => (
              <motion.div key={it.title} {...fade} transition={{ ...fade.transition, delay: (i % 3) * 0.08 }}>
                <Tilt className="interest">
                  <span className="num mono">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="experience" kicker="02 / Where I've worked" title="Experience">
          <div className="timeline">
            {experience.map((e) => (
              <motion.div key={e.company + e.when} {...fade} className="tl-item">
                <Tilt>
                  <div className="row">
                    <div>
                      <h3>{e.company}</h3>
                      <p className="muted">{e.role}</p>
                    </div>
                    <div className="right muted">
                      <div>{e.when}</div>
                      <div>{e.where}</div>
                    </div>
                  </div>
                  <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <div className="tags">{e.stack.map((t) => <span key={t}>{t}</span>)}</div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="03 / Things I've built" title="Projects">
          <div className="filters" role="tablist">
            {Object.entries(projectCats).map(([k, label]) => (
              <button key={k} role="tab" aria-selected={cat === k} className={cat === k ? "on" : ""} onClick={() => setCat(k)}>
                {label} <span>{k === "all" ? projects.length : projects.filter((p) => p.cat === k).length}</span>
              </button>
            ))}
          </div>
          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.div key={p.name} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.3 }}>
                <Tilt as={p.href ? "a" : "div"} {...(p.href ? { href: p.href, target: "_blank", rel: "noreferrer" } : {})} className="project">
                  <span className="muted mono">{p.when}</span>
                  <h3>{p.name}</h3>
                  <p>{p.blurb}</p>
                  <div className="tags">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
                  {p.href && <span className="arrow">↗</span>}
                </Tilt>
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>
        </Section>

        <Section id="achievements" kicker="04 / Beyond the job" title="Achievements & Leadership">
          <div className="grid two">
            {achievements.map((a, i) => (
              <motion.div key={a.title} {...fade} transition={{ ...fade.transition, delay: (i % 2) * 0.08 }}>
                <Tilt className="achievement">
                  <span className="badge" aria-hidden="true">{i === 0 ? "🏆" : "✦"}</span>
                  <div>
                    <h3>{a.title}</h3>
                    <p className="muted">{a.sub}</p>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="skills" kicker="05 / Tools" title="Skills">
          <div className="grid skills">
            {Object.entries(skills).map(([group, list]) => (
              <motion.div key={group} {...fade} className="card">
                <h3>{group}</h3>
                <div className="tags">{list.map((t) => <span key={t}>{t}</span>)}</div>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="education" kicker="06 / Where I studied" title="Education">
          <div className="grid two">
            {education.map((e) => (
              <motion.div key={e.school} {...fade} className="card">
                <h3>{e.school}</h3>
                <p className="muted">{e.degree} · {e.when}</p>
                <p>{e.note}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="07 / Get in touch" title="Let's talk">
          <div className="contact-wrap">
            <motion.div {...fade} className="contact">
              <p className="muted lead">Open to conversations about agentic AI, distributed systems and interesting engineering problems.</p>
              <a className="big" href={`mailto:${profile.email}`}>{profile.email}</a>
              <div className="links">
                <a href={profile.resume} download className="primary-link">Resume (PDF) ↓</a>
                {Object.entries(profile.links).map(([k, v]) => (
                  <a key={k} href={v} target="_blank" rel="noreferrer">{k} ↗</a>
                ))}
              </div>
            </motion.div>
            <motion.img {...fade} transition={{ ...fade.transition, delay: 0.15 }} src="/me.jpg" alt="Sai Phani Pallapothu" className="contact-photo" loading="lazy" />
          </div>
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} Sai Phani Pallapothu</footer>
    </>
  );
}
