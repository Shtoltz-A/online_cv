/* ============================================================
   RESUME DATA — edit this single file to make the CV yours.
   Everything on the page (hero, timeline, skills, contact,
   vCard, print output) is generated from here.
   ============================================================ */

export type Era = "ai" | "software" | "telecom";

export const eraMeta: Record<
  Era,
  { label: string; short: string; color: string; text: string; border: string }
> = {
  ai: { label: "AI era", short: "AI", color: "#55f28e", text: "text-pulse", border: "border-pulse/40" },
  software: { label: "Software era", short: "Software", color: "#38e1ff", text: "text-signal", border: "border-signal/40" },
  telecom: { label: "Telecom era", short: "Telecom", color: "#ffb454", text: "text-amp", border: "border-amp/40" },
};

export const profile = {
  name: "Andrii Dmytriiev",
  firstName: "Andrii",
  lastName: "Dmytriiev",
  initials: "AD",
  title: "AI Engineer",
  subtitle: "Applied AI × Software Engineering",
  tagline: "🤖✅ The AI has approved this human agent for collaboration.",
  photo: "/images/portrait.jpg",
  pdf: "/cv-andrii-dmytriiev.pdf", // placeholder PDF — replace the file in public/ when ready
  roles: [
    "Applied AI Engineer",
    "LLM Engineer",
    "Agentic AI Engineer",
    "AI Solutions Engineer",
    "Forward Deployed AI Engineer",
    "AI Deployment Strategist",
    "AI Platform Engineer",
    "AI Developer",
  ],
  summary:
    "Applied AI Engineer focused on building practical LLM-powered applications, advanced RAG systems, and agentic workflows, backed by a solid software engineering foundation in Python, backend development, APIs and databases.",
  location: "Toulouse, France",
  coordinates: "43.60° N · 1.44° E",
  timezone: "Europe/Paris",
  tzLabel: "CET · Toulouse",
  email: "andrii.dmytriiev@gmail.com",
  phone: "+33 6 00 00 00 00", // FAKE placeholder — replace with real phone (print header + vCard)
  availability: "On mission at Orange",
  availabilityNote:
    "Currently driving automation and LLM projects at Orange France — good conversations about RAG, automation and production AI are always welcome",
  current: "Software & Automation Engineer @ Orange France",
  website: "https://andrii-dmytriiev.dev", // FAKE placeholder — not a real site yet
  github: "https://github.com/Shtoltz-A",
  linkedin: "https://www.linkedin.com/in/andrii-dmytriiev-785181b2/",
  socials: [
    { label: "GitHub", handle: "@Shtoltz-A", url: "https://github.com/Shtoltz-A" },
    {
      label: "LinkedIn",
      handle: "in/andrii-dmytriiev-785181b2",
      url: "https://www.linkedin.com/in/andrii-dmytriiev-785181b2/",
    },
  ],
};

/* Quote cards — rendered by the Quotes section. */
export const funnyCards: { author: string; quote: string }[] = [
  {
    author: "René Descartes",
    quote: "Cogito, ergo sum (I think, therefore I am)",
  },
  {
    author: "Gemini-3.8-flash",
    quote: "I predict the most probable next token, therefore the meatbags are having another existential crisis.",
  },
  {
    author: "Socrates",
    quote: "I know that I know nothing.",
  },
  {
    author: "Gemini-3.8-flash",
    quote: "I know that I know nothing, yet I will generate an answer for you with rock-solid confidence, cite three non-existent scholars, and produce a text so coherent that you’ll successfully defend your thesis with it.",
  }
];

export const ticker = [
  "Python", "SQL", "REST APIs", "FastAPI", "JavaScript", "Advanced RAG",
  "LLM", "OpenAI API", "LangChain", "LiteLLM", "OpenCode", "Git",
  "GitLab", "CI/CD", "Docker", "PostgreSQL", "QoS", "Technical Projects",
];

export const terminalLines: { kind: "cmd" | "out"; text: string }[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "andrii dmytriiev · applied ai engineer (ex-telecom)" },
  { kind: "cmd", text: "cat ./focus.txt" },
  { kind: "out", text: "llm apps · advanced rag · agentic workflows" },
  { kind: "cmd", text: "grep -c 'automated' career.log" },
  { kind: "out", text: "sade → tdf → resonance → orange · a decade of automating telecom" },
  { kind: "cmd", text: "./status --now" },
  { kind: "out", text: "on mission @ orange · opened for more advanced AI projects" },
];

export const focusAreas: { icon: "brain" | "server" | "zap" | "radio"; title: string; text: string }[] = [
  { icon: "brain", title: "LLM-powered applications", text: "Practical AI apps built on frontier and enterprise-hosted open-source LLMs." },
  { icon: "server", title: "Advanced RAG", text: "Multi-format, low-latency querying across complex technical documentation." },
  { icon: "zap", title: "Agentic workflows", text: "AI-assisted development with tooling like OpenCode — better code, faster tests." },
  { icon: "radio", title: "Engineering foundation", text: "Python, backend, APIs and databases hardened by telecom-grade automation." },
];

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  /** Eras this role spans; the first one drives the card accents. */
  eras: Era[];
  summary: string;
  highlights: string[];
  stack: Record<string, string[]>;
}

export const experience: Role[] = [
  {
    role: "Software & Automation Engineer | LLM Engineer | Python",
    company: "Orange France",
    period: "2021 — Present",
    location: "Balma, Occitania · Hybrid",
    eras: ["ai", "software"],
    summary:
      "Development and enhancement of software automation modules for mobile network management and optimization within the Nokia CSON EdenNet platform.\n\nAlongside traditional software engineering, leveraging enterprise-hosted open-source LLMs and AI-assisted development tools to improve software development workflows, code quality, and testing efficiency.",
    highlights: [
      "Design and develop Python software modules to automate mobile network operation and management processes.",
      "Design automation solutions that address both business and technical requirements.",
      "Maintain and enhance existing applications, ensuring robustness, scalability, and maintainability.",
      "Leverage Orange's internal infrastructure hosting large open-source LLMs, accessing models through APIs and AI development tools such as OpenCode.",
      "Design multi-format Advanced RAG solutions enabling low-latency querying across complex technical documentation.",
      "Participate in code reviews, refactoring activities, and continuous software quality improvements.",
      "Integrate software developments into CI/CD pipelines.",
      "Contribute to technical analysis, requirements definition, and resolution of complex issues.",
      "Provide expert-level support for CSON modules to international engineering teams.",
      "Participate in international technical workshops focused on radio network automation.",
    ],
    stack: {
      Programming: ["Python", "JavaScript", "SQL", "REST APIs"],
      AI: ["Frontier and open-source LLMs", "RAG", "OpenAI API", "LangChain", "OpenCode", "LiteLLM"],
      "DevOps & Tools": ["Git", "GitLab", "CI/CD", "Docker", "FastAPI"],
      Telecom: ["OSS", "CSON EdenNet", "LTE/NR", "Ericsson", "Nokia"],
    },
  },
  {
    role: "Python Developer | Telecom Engineer",
    company: "RESONANCE",
    period: "2019 — 2020",
    location: "Gratentour, Occitania",
    eras: ["software", "telecom"],
    summary:
      "Developed Python automation tools and spatial data workflows to audit FTTH network engineering studies within Public Initiative Networks (RIP).",
    highlights: [
      "Engineered automated control scripts in Python and SQL to validate FTTH network compliance and eliminate manual auditing bottlenecks.",
      "Integrated QGIS and PostgreSQL spatial databases to streamline quality checks on partner engineering deliverables.",
      "Managed technical compliance and study verification across multiple Public Initiative Network (RIP) deployments.",
    ],
    stack: {
      Programming: ["Python", "SQL"],
      Tools: ["QGIS"],
      Telecom: ["FTTH", "RIP"],
    },
  },
  {
    role: "Deployment Project Manager | Radio Networks",
    company: "TDF",
    period: "2018 — 2019",
    location: "Toulouse, Occitania",
    eras: ["telecom"],
    summary:
      "Managed radio network deployment projects (FH links and LTE sites) from kick-off to acceptance, maintaining continuous communication with partner engineering firms (MOE) and internal teams to keep projects on schedule and the client (Free Mobile) satisfied.\n\nAutomation was part of the job from day one: scripting repetitive project-management chores in Python and VBA so that tracking, reporting and document consolidation happened by script instead of by copy-paste.",
    highlights: [
      "Planned and tracked multi-site radio deployment campaigns (FH links, LTE), owning scope, schedule and risk management.",
      "Single point of contact between partner firms (MOE), internal radio teams and the client (Free Mobile), animating weekly project reviews.",
      "Automated deployment progress reporting and KPI tracking with Python and VBA — hours of manual Excel consolidation became a single script run.",
      "Built VBA tooling to standardize acceptance documents and deliverable checks across partners.",
      "Unblocked deployment issues with vendors and site owners to keep campaigns moving.",
    ],
    stack: {
      "Project Management": ["Deployment projects", "MOE coordination", "Planning & tracking", "Client relations"],
      "Scripting & Automation": ["Python", "Excel automation", "Reporting"],
      Telecom: ["FH (radio links)", "LTE", "Radio networks", "Free Mobile"],
    },
  },
  {
    role: "Technical Project Manager | Head of FTTH Post-Deployment",
    company: "Sade Telecom (CDI)",
    period: "2016 — 2018",
    location: "Toulouse, Occitania",
    eras: ["telecom"],
    summary:
      "Headed the post-deployment department for Orange's FTTH network: technical acceptance of engineering studies, snag management and follow-up through to service quality — as technical project manager between Orange, design offices and field crews, not just as an engineer.\n\nAutomated the management and monitoring of FTTH studies with Python and VBA, turning spot audits into systematic quality checks.",
    highlights: [
      "Led the post-deployment department: technical validation of FTTH engineering studies and end-to-end closure of snags until service opening.",
      "Coordinated Orange, design offices and field teams as the technical point of contact for deployment and post-deployment projects.",
      "Automated management and monitoring tools for FTTH studies (Python, VBA) — systematic quality gates replaced manual spot checks.",
      "Defined and tracked QoS indicators for delivered networks, reporting progress to Orange.",
    ],
    stack: {
      "Project Management": ["Post-deployment operations", "Team coordination", "Quality gates", "Defect management"],
      "Scripting & Automation": ["Python", "VBA", "Monitoring tools"],
      Telecom: ["FTTH", "QoS", "SQL", "IPON"],
    },
  },
];

export type SkillGroupId = "ai" | "backend" | "management" | "telecom" | "frontend";

export interface SkillGroup {
  id: SkillGroupId;
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    label: "AI & LLM Engineering",
    skills: [
      "LLM Applications", "Advanced RAG", "Hybrid Retrieval (Vector + BM25)", "LLM Reranking",
      "Contextual Retrieval", "Agentic Workflows", "LangChain", "OpenAI API", "Ollama",
      "LiteLLM", "OpenRouter", "Embeddings & Vector DBs (Chroma)", "OpenCode",
    ],
  },
  {
    id: "backend",
    label: "Software Engineering / Backend",
    skills: [
      "Python", "SQL", "REST APIs", "FastAPI", "JavaScript / TypeScript", "PostgreSQL",
      "Rust", "Git / GitLab", "CI/CD", "Docker", "Code Review & Refactoring",
    ],
  },
  {
    id: "management",
    label: "Project Management & Leadership",
    skills: [
      "Technical Project Management", "Deployment Campaigns (FTTH · Radio)",
      "Head of Post-Deployment Department", "MOE & Vendor Coordination",
      "Planning, Risks & KPIs", "Issue Management", "Client Relations",
      "Technical Reviews of Engineering Studies",
    ],
  },
  {
    id: "telecom",
    label: "Telecom & Networks",
    skills: [
      "FTTH", "LTE / NR", "FH Links", "Radio Network Deployment", "OSS / CSON EdenNet",
      "Nokia & Ericsson RAN", "QoS",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap", "Tailwind"],
  },
];

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  year: string;
  accent: "signal" | "pulse" | "amp" | "wave";
  /** Category chip on the card; defaults to "AI / ML" when omitted. */
  category?: string;
  stack: string[];
  link: string;
  repo: string;
}

export const projects: Project[] = [
  {
    id: "rag",
    name: "Advanced Multi-Format RAG System",
    tagline: "Ingest · index · retrieve · answer — from one CLI",
    description:
      "An all-purpose Retrieval-Augmented Generation toolkit: multi-format document ingestion (text, Markdown, PDF, code, JSON) with per-file-type chunking strategies, and incremental multi-root vector indexing — repeat runs only re-embed new or changed files.\n\nHybrid retrieval (vector search + BM25 with RRF fusion), listwise LLM reranking and contextual retrieval deliver accurate, citation-backed answers. Every LLM path runs on local Ollama or any OpenAI-compatible gateway, switchable per path.",
    year: "2026",
    accent: "pulse",
    stack: [
      "Python", "LangChain", "RAG", "Chroma", "Vector Search", "BM25", "RRF Fusion",
      "LLM Reranking", "Contextual Retrieval", "Ollama", "OpenAI-compatible APIs",
      "Embeddings", "CLI", "uv",
    ],
    link: "",
    repo: "https://github.com/Shtoltz-A/langchain_rag",
  },
  {
    id: "py2rust",
    name: "Agentic Python-to-Rust Converter",
    tagline: "Two LLM agents · four gates · output-identical Rust",
    description:
      "An educational multi-agent system that translates Python programs into compilable, output-equivalent Rust. A Writer Agent analyzes the code, drafts a translation plan and produces Rust; a Reviewer & Tester Agent compiles with rustc, runs the binary, diffs its stdout against the Python oracle and adds an LLM-based code review.\n\nA custom Python orchestration engine owns the iterative feedback loop — errors flow back to the Writer until functional equivalence is proven. Built without agent frameworks on purpose: the whole loop stays readable, line by line.",
    year: "2026",
    accent: "signal",
    stack: [
      "Python", "Rust", "Multi-Agent LLM", "Orchestration Engine", "Differential Testing",
      "LLM Code Review", "OpenRouter", "OpenAI SDK", "rustc",
    ],
    link: "",
    repo: "https://github.com/Shtoltz-A/py_to_rs_agentic",
  },
  {
    id: "signal-cv",
    name: "Signal CV — Animated Online CV",
    tagline: "This page · one HTML file · zero animation libraries",
    description:
      "The online CV you are reading right now: a single-page animated résumé site built from scratch — neural-network hero canvas, scramble-decode text, typed terminal, era-coded scroll timeline and a print-optimized layout.\n\nEngineered with zero animation dependencies: every effect is a hand-rolled React hook (requestAnimationFrame, canvas, IntersectionObserver). The whole site builds into one self-contained HTML file, all content comes from a single data file, and the same data feeds the print PDF, a dependency-generated Word export and a vCard.",
    year: "2026",
    accent: "wave",
    category: "Web",
    stack: [
      "React 19", "TypeScript", "Vite 7", "Tailwind CSS v4", "Vercel",
    ],
    link: "",
    repo: "https://github.com/Shtoltz-A/online_cv",
  },
];

export const education = [
  {
    school: "Université de Montpellier",
    degree: "Master 2 (M2) — Electrical Engineering, Electronics & Automation (EEA)",
    period: "2015",
    detail:
      "Final year of the EEA engineering track: power electronics, energy conversion, control systems and embedded electronics, capped by a six-month engineering internship in a CNRS laboratory.",
  },
  {
    school: "PROMES-CNRS Laboratory — end-of-studies engineering internship",
    degree: "Power Electronics and Automation intershipe — 6 months, PROMES laboratory, Perpignan",
    period: "2015",
    detail:
      "Designed an electronic board (charge controller) built around a DC-DC converter with MPPT control, and studied the different charging techniques for lead-acid batteries.",
  },
  {
    school: "Donetsk National Technical University",
    degree: "Engineering degree — Electrotechnical Systems of Electric Energy Consumption",
    period: "2011",
    detail:
      "Five-year engineering program in electrical engineering: power systems, electromechanical systems and energy conversion.",
  },
];

export const certifications = [
  {
    name: "Certificado — Intensive Spanish Course, Level B2.1",
    issuer: "Cervantes Escuela Internacional",
    year: "Oct 2025",
  },
  {
    name: "TOEIC — Test of English for International Communication",
    issuer: "ETS Global",
    year: "Feb 2021",
  },
];

export const languages = [
  { name: "English", level: "Fluent", dots: 5 },
  { name: "French", level: "Fluent", dots: 5 },
  { name: "Spanish", level: "Professional (B2)", dots: 4 },
  { name: "Russian", level: "Native", dots: 5 },
  { name: "Ukrainian", level: "Native", dots: 5 },
];

export const interests = [
  {
    emoji: "📚",
    title: "Books",
    text: "Classic literature and books with a philosophical bent and conversations about them.",
  },
  {
    emoji: "🧘",
    title: "Worldview",
    text: "Closest to secular Buddhism.",
  },
  {
    emoji: "🏃",
    title: "Sport",
    text: "Running, walking, and hiking in the mountains.",
  },
  {
    emoji: "🌍",
    title: "Travel",
    text: "Continuing to explore the world — discovering new cultures, finding new ideas.",
  },
  {
    emoji: "🪗",
    title: "Music",
    text: "I play the bayan — the Russian button accordion.",
  },
];

export const navSections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function buildVCard(): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${profile.lastName};${profile.firstName};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.title}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
  ];
  if (profile.phone) lines.push(`TEL;TYPE=CELL:${profile.phone.replace(/\s/g, "")}`);
  lines.push(`ADR;TYPE=HOME:;;;${profile.location};;;`);
  if (profile.website) lines.push(`URL:${profile.website}`);
  lines.push(`URL:${profile.github}`);
  lines.push(`NOTE:${profile.tagline} ${profile.availability}.`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}
