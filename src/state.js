// Shared, non-React state between the page and the 3D scene (kept out of Scene.jsx so the
// three.js bundle stays lazy-loaded).
export const sceneState = { active: 0 };

export const SCENES = [
  {
    title: "A network of my interests",
    text: "A neural network whose outputs are the things I love working on. Each forward pass lights up one: agentic AI, distributed systems, vision, NLP, RL and robotics, IoT, competitive programming, full stack.",
  },
  {
    title: "Rolling deployments across 5 regions",
    text: "A control plane sends deployment waves through queues to host fleets in five regions. This is the shape of Apollo lifecycle hooks and Host Control Service.",
  },
  {
    title: "Agent orchestration",
    text: "An LLM agent at the centre calls MCP tools (logs, alarms, code diffs, a knowledge base), the way Apollo Deployment Assistant and OnCall Cortex investigate failures.",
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
