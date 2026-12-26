// Shared, non-React state between the page and the 3D scene (kept out of Scene.jsx so the
// three.js bundle stays lazy-loaded).
// textRight: right edge of the hero text as a fraction of viewport width (set by App).
export const sceneState = { active: 0, textRight: 0.55 };

// Short, general captions for the 3D scenes.
export const SCENES = [
  {
    title: "What I'm curious about",
    text: "Signals flow through a network and light up the areas I keep coming back to.",
  },
  {
    title: "Systems at scale",
    text: "Changes roll out region by region and host by host, carried by queues.",
  },
  {
    title: "Agents and tools",
    text: "An AI agent reasons at the centre and reaches out to tools for the context it needs.",
  },
];

// Which scene each page section shows.
export const SECTION_SCENE = {
  top: 0,
  interests: 0,
  experience: 1,
  projects: 2,
  achievements: 0,
  skills: 1,
  education: 0,
  contact: 0,
};
