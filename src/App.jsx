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

      <div className="themes" role="radiogroup" aria-label="Colour theme">
        <span>{THEMES[theme].name}</span>
        {Object.entries(THEMES).map(([id, th]) => (
          <button
            key={id}
            role="radio"
            aria-checked={theme === id}
            aria-label={th.name}
            title={th.name}
            className={theme === id ? "on" : ""}
            style={{ background: `linear-gradient(135deg, ${th.accent} 0 50%, ${th.accent2} 50% 100%)` }}
            onClick={() => pickTheme(id)}
          />
        ))}
      </div>

      <aside className={`hud s${active}`} aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
            <span className="kicker">In the background · {active + 1}/{SCENES.length}</span>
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
          <div className="grid four">
            {interests.map((it, i) => (
              <motion.div key={it.title} {...fade} transition={{ ...fade.transition, delay: (i % 4) * 0.08 }}>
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
