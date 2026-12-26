// All content comes from Sai Phani's resumes (newest wins: SDE Aug 2026 > Dec 2025 > older)
// plus public GitHub repo descriptions. Edit here only.
export const profile = {
  name: "Sai Phani Pallapothu",
  role: "Software Development Engineer @ AWS",
  tagline: "I build systems that scale, and Gen-AI agents that help my daily routine.",
  email: "saiphani.pallapothu@gmail.com",
  resume: "/Sai_Phani_Pallapothu_Resume.pdf",
  links: {
    GitHub: "https://github.com/Saiphani724",
    LinkedIn: "https://www.linkedin.com/in/sai-phani-p/",
    Kaggle: "https://www.kaggle.com/saiphani724",
    Codeforces: "https://codeforces.com/profile/Saiphani724",
    CodeChef: "https://www.codechef.com/users/saiphani724",
  },
};

export const stats = [
  { value: "98%", label: "fewer DynamoDB reads (~100M → ~2M)" },
  { value: "50K", label: "concurrent workflows across 5 regions" },
  { value: "68K+", label: "Apollo environments cleaned up" },
  { value: "90%", label: "faster failed-deployment investigation" },
];

export const interests = [
  { title: "Agentic & Gen AI", text: "LLM agents, MCP servers, RAG and agentic workflows that do real work: deployment triage, on-call root-cause analysis, no-code app building." },
  { title: "Distributed Systems", text: "Async workflow APIs, state machines, queue-driven workers and deployment infrastructure running at AWS scale." },
  { title: "Computer Vision", text: "Diffusion models for shadow removal, CNN ensembles for object recognition, real-time detection on a Raspberry Pi." },
  { title: "Natural Language Processing", text: "Story-inference classification with RoBERTa and T5, speech noise detection with LSTMs, conversational bots." },
  { title: "Reinforcement Learning", text: "Graduate Student Researcher in Reinforcement Learning at Stony Brook. Built an OpenAI Gym environment for a rover with a robotic arm." },
  { title: "Robotics", text: "Built a rover with a robotic arm and trained it with reinforcement learning and generative AI to pick objects from a tray." },
  { title: "Internet of Things", text: "Wearables with predictive analytics for early warning, and deep learning deployed on edge devices." },
  { title: "Competitive Programming", text: "ICPC Greater NY Regionals 2022. Ran contests and editorials, and taught DSA to students." },
  { title: "Full Stack", text: "React, Node, Django and .NET apps, from Microsoft internal tools to Android IDEs." },
];

export const experience = [
  {
    company: "Amazon Web Services",
    role: "Software Development Engineer",
    when: "Nov 2024 – Present",
    where: "Seattle, WA",
    stack: ["Java", "TypeScript", "AWS", "Gen-AI", "MCP", "Python"],
    bullets: [
      "Redesigned Apollo's deployment-blocking computation with batch scheduling, cutting DynamoDB reads by 98% (~100M → ~2M). This removed hot-partition throttling and the cascading deployment failures it caused.",
      "Built Apollo lifecycle hooks that integrate Native ASGs with Apollo deployments. EC2 instances get validated launch and graceful termination through automated SQS workflows, which improved service reliability by 30%.",
      "Designed and built Apollo Host Control Service, an async workflow API with DynamoDB-backed state machines. It supports 50K concurrent workflows across 5 regions and removed client-side timeouts and thread-pool starvation.",
      "Built an SQS-based lifecycle management worker that cleaned up 68K+ Apollo environments, saving 3+ engineer-months.",
      "Built Apollo Deployment Assistant, an AI agent that diagnoses failed deployments. It orchestrates MCP servers for log analysis, alarm investigation and code-diff correlation, then proposes fixes. Investigation time dropped by 90%.",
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
      "Automated data inbound and outbound flows between Workday and Microsoft's SQL databases.",
      "Designed and managed finance forecasting and budgeting tools on Azure and SQL.",
    ],
  },
  {
    company: "Microsoft",
    role: "Software Development Engineer Intern",
    when: "Jan – Jun 2021 · May – Jul 2020",
    where: "Hyderabad, India",
    stack: ["Python", "TypeScript", "React", "C#", ".NET"],
    bullets: [
      "Built Reuse Dictionary, a tool that makes 3,000+ reusable resources searchable across GitHub, NuGet and Azure DevOps.",
      "Built Feedback Engine for Microsoft's Procurement site using Azure Application Insights. Improved search relevance and raised actionable feedback use by 40%.",
    ],
  },
  {
    company: "Quanteon Solutions",
    role: "Software Development Engineer Intern",
    when: "Apr – May 2019",
    where: "Hyderabad, India",
    stack: ["Python", "Deep Learning"],
    bullets: ["Designed and implemented a deep-learning system that extracts metadata from datasets."],
  },
];

// cat: "ai" = Gen AI & agents, "ml" = ML / CV / NLP / RL, "web" = full stack & mobile, "iot" = IoT & edge
export const projects = [
  { name: "OnCall Cortex", when: "Feb 2026", cat: "ai", blurb: "An AI SRE platform for on-call engineers. Interactive log investigation over a knowledge base of service architecture and past incidents, with RAG retrieval and LLM agents doing cross-service root-cause analysis.", stack: ["LLM Agents", "RAG", "Python", "FastAPI", "Neo4j"], href: null },
  { name: "GitCareer.ai", when: "Dec 2025", cat: "ai", blurb: "A personal career platform. It keeps a knowledge base of your work history, skills and projects with a versioned resume archive, tailors resumes to job descriptions, and auto-updates your portfolio site.", stack: ["Gen AI", "RAG", "LangChain", "GPT-4", "React", "Django"], href: null },
  { name: "Resume Revamp", when: "Dec 2023", cat: "ai", blurb: "Tailors a resume to a job description with GPT-4, so candidates can produce role-specific resumes in minutes.", stack: ["GPT-4", "RAG", "LangChain", "React", "Django"], href: "https://github.com/Saiphani724/ResumeRevamp" },
  { name: "RoverArm", when: "May 2023", cat: "ml", blurb: "Built a rover with a robotic arm and trained it with reinforcement learning and generative AI to pick objects from a tray inside a room. Ships an OpenAI Gym environment.", stack: ["Robotics", "RL", "PyTorch", "Transformers"], href: "https://github.com/Saiphani724/RoverArm" },
  { name: "Shadow Removal with Diffusion", when: "Dec 2022", cat: "ml", blurb: "A deep-learning model that removes shadows from an image and restores the content underneath using diffusion.", stack: ["PyTorch", "Diffusion", "Computer Vision"], href: "https://github.com/Saiphani724/shadow-removal-diffusion" },
  { name: "PASTA Inference Classification", when: "Nov 2022", cat: "ml", blurb: "Classifies whether a story warrants an inference statement, by modelling the story's world state.", stack: ["NLP", "TensorFlow", "RoBERTa", "T5"], href: "https://github.com/Saiphani724/pasta-inference-classification" },
  { name: "Keep Her Safe", when: "Jan 2021", cat: "iot", blurb: "An IoT wearable with predictive analytics that acts as an early warning system.", stack: ["IoT", "Android", "Data Analysis"], href: null },
  { name: "AssistPort", when: "Jan 2021", cat: "web", blurb: "A full-stack portal connecting users and tech teams to track, manage and resolve software bugs with real-time updates.", stack: ["React", "Java", "Servlets", "Tomcat"], href: null },
  { name: "Weighted CNN Ensemble", when: "Dec 2020", cat: "ml", blurb: "Object recognition with portrait, square and landscape CNNs combined by weighted average, to avoid the information lost by resizing.", stack: ["Deep Learning", "CNN", "Computer Vision"], href: null },
  { name: "Amrita CMS Bot", when: "2020", cat: "web", blurb: "A chatbot that applies for gate passes for Amrita University students.", stack: ["Chatbot"], href: "https://github.com/Saiphani724/Amrita-CMS-Bot" },
  { name: "Real-time Detection on Raspberry Pi", when: "Jun 2020", cat: "iot", blurb: "Detects and segments microcontroller components in real time with deep learning, deployed on a Raspberry Pi.", stack: ["TensorFlow", "YOLO", "Raspberry Pi"], href: "https://github.com/Saiphani724/ObjectDetection-in-RaspberryPi" },
  { name: "Quiz App", when: "Mar 2020", cat: "web", blurb: "An online quiz platform with auto-evaluation, scorecards, a discussion portal and past-quiz analysis.", stack: ["MongoDB", "Express", "React", "Node"], href: "https://github.com/Saiphani724/QuizApp" },
  { name: "Noise Detection in Speech", when: "Oct 2019", cat: "ml", blurb: "Separates noisy segments from clear voice in an audio clip.", stack: ["TensorFlow", "Keras", "LSTM"], href: null },
  { name: "CodeOnDroid", when: "Aug 2019", cat: "web", blurb: "A mobile compiler and editor with language-specific keyboards for Python, Java, C++ and C, plus variable tracking.", stack: ["Java", "Android", "Firebase"], href: "https://github.com/Saiphani724/CodeOnDroid" },
];

export const projectCats = { all: "All", ai: "Gen AI & Agents", ml: "ML · CV · NLP · RL", web: "Full Stack & Mobile", iot: "IoT & Edge" };

export const achievements = [
  { title: "ICPC Greater New York Regionals 2022", sub: "Ranked #24 of 78 teams" },
  { title: "Teaching Assistant, CSE 337", sub: "Scripting Languages, Stony Brook University" },
  { title: "Graduate Student Researcher", sub: "Reinforcement Learning, Stony Brook University" },
  { title: "Senior Member, Code@Amrita", sub: "Jun 2018 – Jul 2021. Ran workshops on data structures, algorithms, Python, Java and C++, and hosted competitive programming contests and editorials, including for CodeChef contests." },
  { title: "Event Lead & Manager, Anokha techfest", sub: "Feb 2020. Designed and hosted “AI Adept”, a Kaggle contest on a hard ML problem with a small dataset, and “Figure ’em all”, a multi-discipline contest covering competitive programming, code golf, CTF and reverse engineering." },
  { title: "Trainer, CodeChef Workshop", sub: "May 2019. Taught school students problem solving, programming and debugging in Python." },
];

export const skills = {
  "Languages": ["Python", "Java", "TypeScript", "JavaScript", "C#", "C++", "C", "SQL", "MATLAB"],
  "AI / Agents": ["LangChain", "LangGraph", "MCP", "RAG", "Vector KBs", "PyTorch", "TensorFlow", "Keras", "Transformers", "OpenCV", "scikit-learn"],
  "Backend & Cloud": ["AWS", "DynamoDB", "SQS", "EC2", "Azure", ".NET", "Node.js", "NestJS", "FastAPI", "Django", "Flask", "Neo4j", "MongoDB"],
  "Frontend & Mobile": ["React", "Express", "HTML", "CSS", "Android"],
};

export const education = [
  {
    school: "Stony Brook University",
    degree: "MS, Computer Science",
    when: "Aug 2022 – Dec 2023",
    note: "GPA 3.88 / 4. Teaching Assistant for CSE 337. Graduate Student Researcher in Reinforcement Learning. Courses: Applied AI Topics (ChatGPT), Reinforcement Learning, Computer Vision, NLP, Theory of Databases.",
  },
  {
    school: "Amrita School of Engineering",
    degree: "BTech, Computer Science",
    when: "Jun 2017 – Jun 2021",
    note: "GPA 9.1 / 10 with Distinction. Senior Member of Code@Amrita. Event Lead at Anokha techfest.",
  },
];
