export const profile = {
  name: "Sharan Kumar Reddy",
  shortName: "Sharan",
  role: "Software Engineer",
  company: "Indpro",
  location: "Bengaluru, India",
  email: "reddysharankumar@gmail.com",
  github: "https://github.com/sharankumarreddyk",
  linkedin: "https://www.linkedin.com/in/k-sharan-kumar-reddy-01b93930b/",
  blurb:
    "Full-stack and AI engineer taking products from prototype to production in TypeScript and Python — LangGraph agent workflows, RAG search, real-time speech-to-text. Claude Certified Architect – Professional.",
  tagline: "Building software that ships.",
};

export type SkillGroup = {
  label: string;
  number: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    number: "01",
    label: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Svelte / SvelteKit",
      "Angular",
      "Ionic",
      "React Native",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
    ],
  },
  {
    number: "02",
    label: "Backend",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "Python",
      "FastAPI",
      "Django",
      "Directus",
      "REST · GraphQL",
      "WebSockets",
    ],
  },
  {
    number: "03",
    label: "AI & Data",
    items: [
      "OpenAI",
      "Anthropic",
      "Ollama",
      "LangGraph",
      "LangChain",
      "Multi-agent systems",
      "Semantic Kernel",
      "RAG pipelines",
      "Qdrant (vector DB)",
      "OCR (Tesseract / PaddleOCR)",
      "Embeddings",
      "Whisper",
      "PyTorch",
    ],
  },
  {
    number: "04",
    label: "Data & Storage",
    items: [
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Redis",
      "Qdrant",
      "SQL & migrations",
    ],
  },
  {
    number: "05",
    label: "DevOps & Cloud",
    items: [
      "Docker",
      "Kubernetes",
      "AWS",
      "Linode",
      "Vercel",
      "Terraform",
      "GitHub Actions",
      "Sentry",
      "Playwright",
    ],
  },
];

export const marqueeStack = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Svelte",
  "Node.js",
  "Express",
  "Directus",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Qdrant",
  "Redis",
  "Docker",
  "Kubernetes",
  "AWS",
  "Linode",
  "Vercel",
  "OpenAI",
  "Anthropic",
  "LangGraph",
  "PyTorch",
  "RAG",
  "Tailwind",
  "GSAP",
];

export type ProgressionStep = {
  period: string;
  title: string;
  type: "Intern" | "Contract" | "Full-time";
  current?: boolean;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  location?: string;
  points: string[];
  stat: { k: string; v: string };
  startISO?: string;
  progression?: ProgressionStep[];
};

export const experiences: Experience[] = [
  {
    role: "Software Engineer",
    company: "Indpro",
    period: "Oct 2024 — Present",
    location: "Bengaluru · for the Stockholm HQ",
    startISO: "2024-10-01",
    stat: { k: "50+", v: "PRs merged / month" },
    progression: [
      {
        period: "Oct '24 — Nov '24",
        title: "Full Stack Developer",
        type: "Intern",
      },
      {
        period: "Dec '24 — Feb '25",
        title: "Junior Software Developer",
        type: "Intern",
      },
      {
        period: "Mar '25 — Jun '25",
        title: "Junior Software Engineer",
        type: "Contract",
      },
      {
        period: "Jul '25 — Jun '26",
        title: "Junior Software Engineer",
        type: "Full-time",
      },
      {
        period: "Jul '26 — Present",
        title: "Software Engineer",
        type: "Full-time",
        current: true,
      },
    ],
    points: [
      "AI course generator: took a LangGraph agent workflow (FastAPI, OpenAI) from prototype to production — prompts or documents in, full courses out, with per-company token quotas.",
      "Vector search: RAG on Qdrant with hybrid search (RRF), Redis caching, and OCR for scanned PDFs.",
      "Owned data models, APIs and UI on the AI learning platform — ~1,950 commits across Directus / Node.js, PostgreSQL and SvelteKit — and built an AI test agent for it.",
      "Core engineer on a retail returns & claims platform (700+ commits): NestJS + PostgreSQL API, React portals, a React Native app. Led go-live in 3 new countries.",
      "SWAT lead since Dec 2025 — architecture decisions and escalations across products; mentored the 2025 intern cohort on full-stack and RAG projects.",
      "Built the company's shared AI-coding skills library for planning, implementation and PR review.",
    ],
  },
  {
    role: "BCA — Bachelor of Computer Applications",
    company: "MS Ramaiah College of Arts, Science and Commerce",
    period: "2022 — 2025",
    location: "Bengaluru",
    stat: { k: "3 yrs", v: "self-taught the modern stack" },
    points: [
      "Foundations in algorithms, OS, networks, databases, and software engineering.",
      "Self-directed deep dives into modern web, AI and infra outside the curriculum.",
    ],
  },
  {
    role: "MEC & CMA Foundation",
    company: "Master Minds",
    period: "2020 — 2022",
    location: "Pre-degree",
    stat: { k: "2022", v: "pivot: commerce → code" },
    points: ["Commerce & finance foundation before pivoting to software."],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  applied: string;
};

export const certifications: Certification[] = [
  {
    name: "Claude Certified Architect – Professional",
    issuer: "Anthropic",
    applied: "kubeai-ops · AI-Skills · agent workflows and RAG in production",
  },
  {
    name: "Professional Scrum Master I",
    issuer: "Scrum.org",
    applied: "SWAT lead · mentoring the 2025 intern cohort",
  },
];

export type Project = {
  name: string;
  description: string;
  why?: string;
  tags: string[];
  url?: string; // omitted = private repo, card renders without a link
  cover:
    | "kubeai"
    | "restaurantos"
    | "aiskills"
    | "collegeerp"
    | "linkbuild"
    | "projects"
    | "gym"
    | "voice";
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    name: "Real-Time Voice Transcription",
    description:
      "Streams mic audio over WebSockets to a faster-whisper service — live transcripts in about 500 ms.",
    why: "I wanted to see how low the latency could go before the model became the bottleneck.",
    tags: ["Next.js", "FastAPI", "Whisper", "WebSockets"],
    cover: "voice",
  },
  {
    name: "AI-Skills",
    description:
      "Personal lab for AI experiments — TypeScript & Python prototypes exploring agentic workflows and tooling patterns.",
    why: "A sandbox to fail in. Most of these never shipped — which is the point.",
    tags: ["Python", "TypeScript", "AI agents"],
    cover: "aiskills",
  },
  {
    name: "RestaurantOS",
    description:
      "Full-stack restaurant management system — orders, menu, kitchen, billing. Dockerised for one-command deploys.",
    why: "Because every off-the-shelf POS I tried felt like a 2012 wedding website.",
    tags: ["JavaScript", "Node.js", "Docker"],
    url: "https://github.com/sharankumarreddyk/RestaurantOS",
    cover: "restaurantos",
  },
  {
    name: "College-ERP",
    description:
      "End-to-end ERP for a college — students, faculty, attendance, results. JavaScript across the stack.",
    why: "Built during BCA. Taught me more about state management than any tutorial.",
    tags: ["JavaScript", "Full-stack"],
    url: "https://github.com/sharankumarreddyk/College-ERP",
    cover: "collegeerp",
  },
];

export const navLinks = [
  { label: "Index", href: "#top", number: "00" },
  { label: "Work", href: "#work", number: "01" },
  { label: "Projects", href: "#projects", number: "02" },
  { label: "Skills", href: "#skills", number: "03" },
  { label: "Experience", href: "#experience", number: "04" },
  { label: "About", href: "#about", number: "05" },
  { label: "Contact", href: "#contact", number: "06" },
];
