// Shared, non-React state between the page and the 3D scene (kept out of Scene.jsx so the
// three.js bundle stays lazy-loaded).
export const sceneState = { active: 0 };

export const SCENES = [
  {
    title: "Agent orchestration",
    text: "An LLM agent at the centre calls MCP tools (logs, alarms, code diffs, a knowledge base). Apollo Deployment Assistant triages failed deployments the same way.",
  },
  {
    title: "Rolling deployments across 5 regions",
    text: "A control plane sends deployment waves through queues to host fleets in five regions. This is the shape of Apollo lifecycle hooks and Host Control Service.",
  },
  {
    title: "A neural network forward pass",
    text: "Activations move layer by layer, as in the models behind RoverArm, diffusion shadow removal and PASTA inference classification.",
  },
];

// Which scene each page section shows.
export const SECTION_SCENE = {
  top: 0,
  interests: 0,
  experience: 1,
  projects: 2,
  achievements: 2,
  skills: 1,
  education: 2,
  contact: 0,
};
