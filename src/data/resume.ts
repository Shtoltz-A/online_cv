/* ============================================================
   RESUME DATA — edit this single file to make the CV yours.
   Everything on the page (hero, timeline, skills, projects,
   contact, vCard, print output) is generated from here.
   ============================================================ */

export type Era = "ai" | "software" | "telecom";

export const eraMeta: Record<Era, { label: string; color: string; text: string; border: string }> = {
  ai: { label: "AI era", color: "#55f28e", text: "text-pulse", border: "border-pulse/40" },
  software: { label: "Software era", color: "#38e1ff", text: "text-signal", border: "border-signal/40" },
  telecom: { label: "Telecom era", color: "#ffb454", text: "text-amp", border: "border-amp/40" },
};

export const profile = {
  name: "Alex Novak",
  firstName: "Alex",
  lastName: "Novak",
  initials: "AN",
  title: "AI Engineer",
  subtitle: "Software × Telecoms",
  tagline: "From packet cores to parameter counts.",
  roles: [
    "AI ENGINEER",
    "LLM SYSTEMS & RAG",
    "MLOPS & INFERENCE",
    "SOFTWARE ARCHITECT",
    "EX-TELECOM ENGINEER",
  ],
  summary:
    "AI engineer with 10 years of shipping software that couldn't go down — first in telecom networks, now in production ML. I design LLM systems, evaluation pipelines and edge inference that survive real traffic, not just demos.",
  location: "Berlin, Germany",
  coordinates: "52.52° N · 13.40° E",
  timezone: "Europe/Berlin",
  tzLabel: "CET · Berlin",
  email: "hello@alexnovak.dev",
  phone: "+49 151 2345 6789",
  availability: "Open to senior AI roles",
  availabilityNote: "Remote / EU · Hybrid Berlin",
  current: "LLM Platform @ Synapse Labs",
  website: "https://alexnovak.dev",
  github: "https://github.com/alexnovak-dev",
  linkedin: "https://www.linkedin.com/in/alexnovak-dev",
};

export const stats: { value: number; decimals?: number; suffix: string; label: string }[] = [
  { value: 10, suffix: "+", label: "years engineering" },
  { value: 24, suffix: "", label: "models in production" },
  { value: 12, suffix: "", label: "telecom markets served" },
  { value: 99.95, decimals: 2, suffix: "%", label: "platform uptime" },
];

export const ticker = [
  "PyTorch", "LangGraph", "RAG", "vLLM", "ONNX", "TensorRT", "Kubernetes",
  "FastAPI", "TypeScript", "React", "Go", "Kafka", "pgvector", "Airflow",
  "5G NR", "LTE RAN", "SIP / IMS", "Edge / MEC", "Grafana", "AWS",
];

export const focusAreas: { icon: "brain" | "server" | "zap" | "radio"; title: string; text: string }[] = [
  { icon: "brain", title: "LLM systems & agents", text: "RAG architectures, tool-using agents, evals and guardrails that hold up in production." },
  { icon: "server", title: "ML platforms & MLOps", text: "Training-to-serving pipelines, model registries, canary rollouts and drift monitoring." },
  { icon: "zap", title: "Real-time inference", text: "Quantized, batched, routed — p95 latencies measured in tens of milliseconds." },
  { icon: "radio", title: "Network intelligence", text: "Anomaly detection and forecasting on live RAN telemetry across 12 markets." },
];

export const terminalLines: { kind: "cmd" | "out"; text: string }[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "alex novak · ai engineer (ex-telecom)" },
  { kind: "cmd", text: "cat ./focus.txt" },
  { kind: "out", text: "llm systems · rag · mlops · edge inference" },
  { kind: "cmd", text: "grep -c 'shipped' career.log" },
  { kind: "out", text: "24 models · 12 markets · 0 missed pagers" },
  { kind: "cmd", text: "./status --now" },
  { kind: "out", text: "open to senior ai roles — remote / eu" },
];

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  era: Era;
  blurb: string;
  points: string[];
  stack: string[];
}

export const experience: Role[] = [
  {
    company: "Synapse Labs",
    role: "Senior AI Engineer",
    period: "2022 — Present",
    location: "Berlin · Remote",
    era: "ai",
    blurb: "Leading the LLM platform team (4 engineers) behind an ops-copilot used by 3,000+ daily users.",
    points: [
      "Architected a RAG platform over 40k runbooks and incident tickets — mean time to resolution down 38%.",
      "Built the evaluation harness (golden sets, LLM-as-judge, regression gates) that cut hallucination escalations by 61%.",
      "Reduced inference spend 45% via quantization, semantic caching and small-model routing.",
      "Shipped streaming agent workflows with tool sandboxes, tracing and per-tenant guardrails.",
    ],
    stack: ["Python", "PyTorch", "LangGraph", "vLLM", "FastAPI", "pgvector", "Kubernetes", "AWS"],
  },
  {
    company: "Waveform Telecom",
    role: "Machine Learning Engineer",
    period: "2019 — 2022",
    location: "Berlin, DE",
    era: "ai",
    blurb: "Brought ML into network operations across a 12-market European footprint.",
    points: [
      "Built LSTM + gradient-boosting anomaly detection on live 4G/5G KPIs — 72% of degradations flagged 30 min early.",
      "Designed the feature store and Airflow pipelines processing 1.2M time series per day.",
      "Took models from notebook to NOC dashboards: drift alerts, retraining loops, Grafana SLOs.",
      "Ran the internal ML guild; moved 6 network engineers into productive ML workflows.",
    ],
    stack: ["PyTorch", "XGBoost", "Kafka", "Airflow", "Docker", "Grafana", "PostgreSQL"],
  },
  {
    company: "Craftbase Systems",
    role: "Software Engineer",
    period: "2017 — 2019",
    location: "Ljubljana, SI",
    era: "software",
    blurb: "Full-stack engineering on OSS/BSS platforms billing millions of events a day.",
    points: [
      "Rebuilt the billing mediation pipeline as Go microservices — 2M events/day at 99.95% uptime.",
      "Shipped real-time React dashboards streaming 50k metrics/s over WebSockets.",
      "Introduced CI/CD and contract testing; release cadence went from monthly to daily.",
    ],
    stack: ["Go", "Node.js", "TypeScript", "React", "PostgreSQL", "RabbitMQ", "Docker"],
  },
  {
    company: "Nordicell Networks",
    role: "Telecom Engineer",
    period: "2015 — 2017",
    location: "Stockholm, SE",
    era: "telecom",
    blurb: "Radio access and core network engineering — where the latency obsession started.",
    points: [
      "Integrated and optimized LTE RAN across 300+ sites; lifted cell-edge throughput 22%.",
      "Debugged SIP/IMS call flows and VoLTE handovers with protocol-level tracing.",
      "Automated drive-test analysis with Python — reports that took days became minutes.",
    ],
    stack: ["LTE / 5G NR", "SIP / IMS", "OSS", "Python", "Wireshark", "SQL"],
  },
];

export interface SkillGroup {
  id: Era;
  title: string;
  blurb: string;
  skills: { name: string; level: number; note: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: "AI / Machine Learning",
    blurb: "The day job — models that earn their keep.",
    skills: [
      { name: "LLM apps, RAG & agents", level: 5, note: "LangGraph · vLLM · evals" },
      { name: "MLOps & model serving", level: 5, note: "K8s · registries · canaries" },
      { name: "Deep learning", level: 4, note: "PyTorch · transformers" },
      { name: "Classical ML", level: 4, note: "XGBoost · forecasting" },
      { name: "Vector search & retrieval", level: 4, note: "pgvector · hybrid ranking" },
      { name: "Inference optimization", level: 4, note: "ONNX · TensorRT · quants" },
    ],
  },
  {
    id: "software",
    title: "Software Engineering",
    blurb: "A decade of code that had to stay up.",
    skills: [
      { name: "Python", level: 5, note: "FastAPI · asyncio · tooling" },
      { name: "TypeScript / React", level: 5, note: "SPAs · dashboards · DX" },
      { name: "APIs & distributed systems", level: 5, note: "gRPC · queues · events" },
      { name: "Go", level: 4, note: "high-throughput services" },
      { name: "Data stores", level: 4, note: "PostgreSQL · Redis · Kafka" },
      { name: "Cloud & containers", level: 4, note: "AWS · Docker · K8s · IaC" },
    ],
  },
  {
    id: "telecom",
    title: "Networks & Telecom",
    blurb: "The unfair advantage — I speak fluent packet.",
    skills: [
      { name: "LTE RAN / 5G NR", level: 5, note: "integration · optimization" },
      { name: "Network KPIs & OSS", level: 5, note: "telemetry · NOC tooling" },
      { name: "Core, SIP & IMS", level: 4, note: "VoLTE · call flows" },
      { name: "Edge / MEC", level: 4, note: "on-prem inference nodes" },
      { name: "Streaming telemetry", level: 4, note: "Kafka · 1.2M series/day" },
      { name: "DSP fundamentals", level: 3, note: "signals · spectrum" },
    ],
  },
];

export const radarAxes = [
  { label: "AI / LLM", now: 94, then: 18 },
  { label: "SOFTWARE", now: 90, then: 72 },
  { label: "TELECOM", now: 68, then: 92 },
  { label: "MLOPS", now: 88, then: 15 },
  { label: "DATA ENG", now: 82, then: 48 },
  { label: "LEADERSHIP", now: 80, then: 30 },
];

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  categories: Era[];
  year: string;
  accent: "signal" | "pulse" | "amp" | "wave";
  metrics: { value: string; label: string }[];
  stack: string[];
  spark: number[];
  link: string;
  repo: string;
}

export const projects: Project[] = [
  {
    id: "copilot",
    name: "TelcoOps Copilot",
    tagline: "RAG assistant for network operations",
    description:
      "Agent that reads 40k runbooks, tickets and live alarms, then proposes verified fixes with citations. Evaluation-gated deploys keep it honest.",
    categories: ["ai", "telecom"],
    year: "2025",
    accent: "pulse",
    metrics: [
      { value: "−38%", label: "mean time to resolve" },
      { value: "40k", label: "docs indexed" },
    ],
    stack: ["LangGraph", "pgvector", "FastAPI", "Llama 3", "K8s"],
    spark: [82, 76, 71, 66, 64, 58, 55, 51, 49, 47, 44, 41],
    link: "https://alexnovak.dev/projects/telcoops-copilot",
    repo: "https://github.com/alexnovak-dev/telcoops-copilot",
  },
  {
    id: "sentinel",
    name: "RAN Sentinel",
    tagline: "Anomaly detection on live 4G/5G KPIs",
    description:
      "LSTM + boosted-tree ensemble watching 1.2M time series a day across 12 markets, paging NOCs before customers notice degradation.",
    categories: ["ai", "telecom"],
    year: "2022",
    accent: "amp",
    metrics: [
      { value: "72%", label: "faults flagged early" },
      { value: "30 min", label: "median lead time" },
    ],
    stack: ["PyTorch", "XGBoost", "Kafka", "Airflow", "Grafana"],
    spark: [20, 26, 24, 33, 41, 39, 52, 58, 61, 66, 70, 72],
    link: "https://alexnovak.dev/projects/ran-sentinel",
    repo: "https://github.com/alexnovak-dev/ran-sentinel",
  },
  {
    id: "gateway",
    name: "Edge Inference Gateway",
    tagline: "Vision models on MEC nodes",
    description:
      "Go service fronting ONNX/TensorRT runtimes on edge hardware — batching, quantization and routing tuned until the p95 stopped blinking.",
    categories: ["ai", "software"],
    year: "2024",
    accent: "signal",
    metrics: [
      { value: "40 ms", label: "p95 latency" },
      { value: "−45%", label: "inference cost" },
    ],
    stack: ["Go", "ONNX", "TensorRT", "gRPC", "Kubernetes"],
    spark: [96, 88, 79, 74, 66, 61, 58, 52, 49, 46, 42, 40],
    link: "https://alexnovak.dev/projects/edge-gateway",
    repo: "https://github.com/alexnovak-dev/edge-inference-gateway",
  },
  {
    id: "pulseboard",
    name: "Pulseboard",
    tagline: "Real-time OSS metrics dashboard",
    description:
      "React + WebSocket telemetry wall streaming 50k metrics/s from network probes, with virtualized charts that never drop a frame.",
    categories: ["software", "telecom"],
    year: "2019",
    accent: "wave",
    metrics: [
      { value: "50k/s", label: "metrics streamed" },
      { value: "60 fps", label: "chart rendering" },
    ],
    stack: ["TypeScript", "React", "Node.js", "WebSockets", "Redis"],
    spark: [12, 18, 25, 31, 30, 38, 42, 45, 47, 48, 49, 50],
    link: "https://alexnovak.dev/projects/pulseboard",
    repo: "https://github.com/alexnovak-dev/pulseboard",
  },
];

export const education = [
  {
    school: "KTH Royal Institute of Technology",
    degree: "MSc, Communication Systems",
    period: "2013 — 2015",
    detail: "Thesis: machine learning for interference classification in dense LTE deployments. Stockholm, Sweden.",
  },
  {
    school: "University of Ljubljana",
    degree: "BSc, Electrical Engineering",
    period: "2010 — 2013",
    detail: "Signal processing, networks and the first lines of C that started all of this. Ljubljana, Slovenia.",
  },
];

export const certifications = [
  { name: "AWS Certified Machine Learning — Specialty", issuer: "Amazon Web Services", year: "2024" },
  { name: "CKA — Certified Kubernetes Administrator", issuer: "CNCF", year: "2023" },
  { name: "Deep Learning Specialization", issuer: "DeepLearning.AI", year: "2020" },
  { name: "5G NR & Massive MIMO Professional", issuer: "Telecom training track", year: "2019" },
];

export const languages = [
  { name: "English", level: "Fluent", dots: 5 },
  { name: "German", level: "Professional", dots: 4 },
  { name: "Slovenian", level: "Native", dots: 5 },
];

export const community = [
  { title: "“RAG that survives production” — talk", where: "PyData Berlin", year: "2024" },
  { title: "ML guild founder & mentor", where: "Waveform Telecom", year: "2021" },
  { title: "Open-source: eval harness snippets", where: "GitHub", year: "ongoing" },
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
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${profile.lastName};${profile.firstName};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.title} — ${profile.subtitle}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `TEL;TYPE=CELL:${profile.phone.replace(/\s/g, "")}`,
    `ADR;TYPE=HOME:;;;${profile.location};;;`,
    `URL:${profile.website}`,
    `URL:${profile.github}`,
    `NOTE:${profile.tagline} ${profile.availability}.`,
    "END:VCARD",
  ].join("\r\n");
}