// Colour palettes. h = 3D hue per scene (0 interests net, 1 infra, 2 agents),
// t = background tint per scene, tb = secondary tint.
export const THEMES = {
  // Between Ember and Sunset: coral and rose on a warm wine-dark base, with soft peach (not yellow).
  dusk: { name: "Dusk", bg: "#160c12", fg: "#fcf1ed", muted: "#bfa8a3", accent: "#ff7f66", accent2: "#ff5c8a", h: ["#ff8a6b", "#ffad7a", "#ff6b9a"], t: ["#46182a", "#41220f", "#3d1131"], tb: "#21101b" },
  terminal: { name: "Terminal", bg: "#0a0b0a", fg: "#eef3ea", muted: "#9aa397", accent: "#a3e635", accent2: "#4ade80", h: ["#a3e635", "#facc15", "#4ade80"], t: ["#1f2d0b", "#2a2709", "#0d2b18"], tb: "#101410" },
  ember: { name: "Ember", bg: "#110c09", fg: "#f7efe8", muted: "#b5a69a", accent: "#fb923c", accent2: "#f43f5e", h: ["#fb923c", "#facc15", "#f43f5e"], t: ["#3d1d0c", "#3a300a", "#3d0f1a"], tb: "#1f1510" },
  sunset: { name: "Sunset", bg: "#120a1c", fg: "#fbf1f4", muted: "#b9a8bd", accent: "#fb7185", accent2: "#fbbf24", h: ["#f472b6", "#fbbf24", "#a78bfa"], t: ["#4a1238", "#3d2a0c", "#2a1450"], tb: "#1f0f3a" },
  aurora: { name: "Aurora", bg: "#0a0f1f", fg: "#eef1f8", muted: "#9aa3b8", accent: "#5eead4", accent2: "#818cf8", h: ["#a78bfa", "#fbbf24", "#5eead4"], t: ["#2a1450", "#3b2a0c", "#0f3d4c"], tb: "#1e1b4b" },
  nebula: { name: "Nebula", bg: "#0c0716", fg: "#f3eefb", muted: "#a99fbd", accent: "#e879f9", accent2: "#22d3ee", h: ["#e879f9", "#22d3ee", "#8b5cf6"], t: ["#3b0f4a", "#0b3344", "#24124f"], tb: "#160b2e" },
  ocean: { name: "Ocean", bg: "#06121f", fg: "#eaf4fb", muted: "#93a8ba", accent: "#38bdf8", accent2: "#2dd4bf", h: ["#38bdf8", "#fbbf24", "#2dd4bf"], t: ["#0b2e4d", "#2f260b", "#073b3a"], tb: "#0a1b3a" },
};
export const DEFAULT_THEME = "ember";

// Read by the 3D scene every frame; bump v to make it rebuild its colours.
export const themeState = { v: 0, theme: THEMES[DEFAULT_THEME] };

export function applyTheme(id) {
  const th = THEMES[id] || THEMES[DEFAULT_THEME];
  const s = document.documentElement.style;
  const vars = { bg: th.bg, fg: th.fg, muted: th.muted, accent: th.accent, accent2: th.accent2, h0: th.h[0], h1: th.h[1], h2: th.h[2], t0: th.t[0], t1: th.t[1], t2: th.t[2], tb: th.tb };
  for (const [k, v] of Object.entries(vars)) s.setProperty(`--${k}`, v);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", th.bg);
  themeState.theme = th;
  themeState.v++;
}
