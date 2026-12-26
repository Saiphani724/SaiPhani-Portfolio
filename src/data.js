// All content comes from the Dec 2025 resume. Edit here only.
export const profile = {
  name: "Sai Phani Pallapothu",
  role: "Software Development Engineer @ AWS",
  tagline: "I build distributed systems and Gen-AI agents.",
  email: "saiphani724@gmail.com",
  links: {
    GitHub: "https://github.com/Saiphani724",
    LinkedIn: "https://www.linkedin.com/in/sai-phani-p/",
    Kaggle: "https://www.kaggle.com/saiphani724",
    Codeforces: "https://codeforces.com/profile/Saiphani724",
    CodeChef: "https://www.codechef.com/users/saiphani724",
  },
};

export const stats = [
  { value: "68K+", label: "Apollo environments cleaned up" },
  { value: "20K+", label: "services on Host Control Service" },
  { value: "70%", label: "faster failure investigation (MCP)" },
  { value: "80%+", label: "support queries resolved by agent" },
];

export const experience = [
  {
    company: "Amazon Web Services",
    role: "Software Development Engineer",
    when: "Nov 2024 – Present",
    where: "Seattle, WA",
    stack: ["Java", "TypeScript", "AWS", "Gen-AI", "MCP", "Python"],
    bullets: [
      "Built Apollo lifecycle hooks integrating Native ASGs with Apollo deployments, giving validated launch and graceful termination of EC2 instances through SQS-based workflows. Improved service reliability by 30%.",
      "Built an SQS-based lifecycle management worker that cleaned up 68K+ Apollo environments, saving 3+ engineer-months.",
      "Built an MCP server for Apollo so Amazon Q can investigate deployment failures, cutting investigation time by 70%.",
      "Designed the async Host Control Service to replace CLI tools, fixing timeouts and cutting infrastructure cost for 20K+ services.",
    ],
  },
  {
    company: "Lean Innovation Labs",
    role: "Software Dev Engineer, AI / ML",
    when: "May 2023 – Nov 2024",
    where: "Reston, VA",
    stack: ["Python", "TypeScript", "Node.js", "LangChain", "LangGraph"],
    bullets: [
      "Lead developer of Flowscript.ai, an LLM-based no-code platform that builds apps with custom databases, workflows, APIs and pages from plain-English requirements. Cut development effort by 90%.",
      "Designed an LLM customer-support chatbot with workflow automation, RAG search and SQL analytics on LangChain and LangGraph. It resolves 80%+ of queries on its own.",
    ],
  },
  {
    company: "Microsoft",
    role: "Software Development Engineer",
    when: "Jul 2021 – Aug 2022",
    where: "Hyderabad, India",
    stack: ["C#", ".NET", "SQL", "Node.js", "Azure Bot Framework"],
    bullets: [
      "Built AutoOps Bot, a Teams bot for managing Azure services, saving about 40 hours a month of team effort.",
      "Designed and managed finance forecasting and budgeting tools on Azure and SQL.",
    ],
  },
  {
    company: "Microsoft",
    role: "Software Development Engineer Intern",
    when: "Jan – Jun 2021 · May – Jul 2020",
    where: "Hyderabad, India",
    stack: ["Python", "TypeScript", "C#", ".NET"],
    bullets: [
      "Built Reuse Dictionary, a tool that makes 3,000+ reusable resources searchable across GitHub, NuGet and Azure DevOps.",
      "Built Feedback Engine for Microsoft's Procurement site using Azure Application Insights. Improved search relevance and raised actionable feedback use by 40%.",
    ],
  },
];

export const projects = [
  {
    name: "Resume Revamp",
    when: "Dec 2023",
    blurb: "Tailors a resume to a job description with GPT-4, producing role-specific resumes.",
    stack: ["GPT-4", "RAG", "LangChain", "React", "Django"],
    href: "https://github.com/Saiphani724/ResumeRevamp",
  },
  {
    name: "Shadow Removal with Diffusion",
    when: "Dec 2022",
    blurb: "Shadow removal using diffusion models, built on improved denoising diffusion.",
    stack: ["PyTorch", "Diffusion", "Computer Vision"],
    href: "https://github.com/Saiphani724/shadow-removal-diffusion",
  },
  {
    name: "RoverArm",
    when: "May 2023",
    blurb: "An OpenAI Gym environment for a rover with a robotic arm, for reinforcement learning.",
    stack: ["Python", "Gym", "Reinforcement Learning"],
    href: "https://github.com/Saiphani724/RoverArm",
  },
  {
    name: "CodeOnDroid",
    when: "Dec 2022",
    blurb: "An Android IDE for competitive programming with custom language-aware keyboards.",
    stack: ["Java", "Android", "Firebase"],
    href: "https://github.com/Saiphani724/CodeOnDroid",
  },
  {
    name: "PASTA Inference Classification",
    when: "Nov 2022",
    blurb: "Inference classification on the PASTA dataset.",
    stack: ["Python", "NLP"],
    href: "https://github.com/Saiphani724/pasta-inference-classification",
  },
  {
    name: "AssistPort",
    when: "Jan 2021",
    blurb: "Full-stack portal to track, manage and resolve software bugs with real-time updates.",
    stack: ["React", "Java"],
    href: null,
  },
];

export const skills = {
  "Languages": ["Python", "Java", "TypeScript", "JavaScript", "C#", "C++", "C", "SQL", "MATLAB"],
  "AI / Agents": ["LangChain", "LangGraph", "MCP", "RAG", "PyTorch", "TensorFlow", "OpenCV", "scikit-learn"],
  "Backend & Cloud": ["AWS", "EC2", "SQS", "Azure", ".NET", "Node.js", "NestJS", "Django", "Flask"],
  "Frontend": ["React", "HTML", "CSS"],
};

export const education = [
  {
    school: "Stony Brook University",
    degree: "MS, Computer Science",
    when: "Aug 2022 – Dec 2023",
    note: "GPA 3.88 / 4. Teaching Assistant for CSE 337 (Scripting Languages). Graduate Student Researcher in Reinforcement Learning.",
  },
  {
    school: "Amrita School of Engineering",
    degree: "BTech, Computer Science",
    when: "Jun 2017 – Jun 2021",
    note: "GPA 9.1 / 10 with Distinction. Senior Member of Code@Amrita. Event Lead at Anokha techfest (ran the Kaggle contest AI Adept).",
  },
];
