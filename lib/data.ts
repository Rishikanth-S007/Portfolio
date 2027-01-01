export type Role = "swe" | "ds";
export type ToneKey = "sa" | "em" | "am";

export const GITHUB = "https://github.com/Rishikanth-S007";
export const LINKEDIN = "https://www.linkedin.com/in/rishikanth-s-5460b6327";
export const LEETCODE = "https://leetcode.com/u/Rishikanth_S";
export const EMAIL = "rishikanthsenthilkumar@gmail.com";
export const RESUME = {
  swe: "/resume/Rishikanth_S_CV_2026_SWE.pdf",
  ds: "/resume/Rishikanth_S_CV_2026_DS.pdf",
  full: "/resume/Rishikanth_S_CV_2026_Full.pdf",
};

export const TONES: Record<ToneKey, { hex: string; glow: string }> = {
  sa: { hex: "#7BA4F4", glow: "rgba(123,164,244,0.10)" },
  em: { hex: "#46C49B", glow: "rgba(70,196,155,0.10)" },
  am: { hex: "#B39DF5", glow: "rgba(179,157,245,0.10)" },
};
export const NEUTRAL = "rgba(255,255,255,0.32)";
export const COPPER = "#D9966A";

export interface Project {
  id: string;
  tone: ToneKey;
  cat: string;
  title: string;
  kind: string;
  short: string;
  d1: string;
  d2: string;
  stack: string[];
  /** Set a real URL here to show the button; null hides it. */
  repo: string | null;
  demo: string | null;
  /** Live preview shown on hover (see ProjectPreview). Omit for projects without a live site. */
  preview?: { url: string; poster: string; caption: string };
}

export const PROJECTS: Record<string, Project> = {
  attendance: { id: "attendance", tone: "em", cat: "AI · Full-stack", title: "Attendance Pro",
    kind: "Face-recognition attendance system · Self-hosted",
    short: "Face-verified check-in and check-out with an admin dashboard, built to run offline on kiosks with Docker Compose.",
    d1: "Express and MongoDB API, a FastAPI and dlib face service, a React admin dashboard and an Expo employee app.",
    d2: "Shift rules, leave balances, device keys, audit log and reports. Runs on your own network with Docker Compose.",
    stack: ["Node.js", "FastAPI", "React", "MongoDB"],
    repo: "https://github.com/Rishikanth-S007/Attendance",
    demo: "https://attendance-eight-alpha.vercel.app/",
    preview: { url: "https://attendance-eight-alpha.vercel.app/?preview=1", poster: "/previews/attendance.png", caption: "sample data · attendance-eight-alpha.vercel.app" } },
  devpulse: { id: "devpulse", tone: "sa", cat: "Full-stack · Backend", title: "DevPulse",
    kind: "Developer productivity and repository management · Academic project",
    short: "Spring Boot and React review queue with JWT auth, role-based access and pull request workflows.",
    d1: "React 19 review-queue console on a Java 17 / Spring Boot 3.2 REST API for repositories, commits, issues and pull requests.",
    d2: "JWT authentication, role-based access, pull request workflows, productivity scoring and Swagger / OpenAPI docs.",
    stack: ["Spring Boot", "React", "MySQL"],
    repo: "https://github.com/Rishikanth-S007/DevPulse",
    demo: "https://dev-pulse-ten-umber.vercel.app/",
    preview: { url: "https://dev-pulse-ten-umber.vercel.app/?preview=1", poster: "/previews/devpulse.png", caption: "live · dev-pulse-ten-umber.vercel.app" } },
  shadow: { id: "shadow", tone: "am", cat: "AI · Developer tools", title: "Shadow Architect",
    kind: "Pull request reviewer with team memory · Independent project",
    short: "Warns on a pull request when it touches code that has broken before, citing the incident and the safer path.",
    d1: "A GitHub webhook service that matches each pull request's diff against remembered incidents and standing rules, then posts one comment and shows each match beside the changed line.",
    d2: "Hindsight memory and Groq summaries are optional and gated; merged reverts become candidates a person approves. 267 automated tests run against local fake servers.",
    stack: ["Node.js", "Express", "GitHub API", "Hindsight", "Groq"],
    repo: "https://github.com/Rishikanth-S007/Hindsight-Prj",
    demo: "https://hindsight-prj.vercel.app/?preview=1",
    preview: { url: "https://hindsight-prj.vercel.app/?preview=1", poster: "/previews/shadow-architect.png", caption: "sample data · hindsight-prj.vercel.app" } },
  codesync: { id: "codesync", tone: "sa", cat: "Full-stack · Real-time", title: "CodeSync",
    kind: "Real-time collaborative coding practice · Independent project",
    short: "Live multi-user editing with sandboxed code execution (Yjs, Monaco, WebSockets, Judge0).",
    d1: "Live multi-user editing with Yjs, Monaco and WebSockets, plus authentication, a 16-problem bank and submission history.",
    d2: "Sandboxed code execution through Judge0 with a per-language test harness, verified through browser-based testing.",
    stack: ["React", "TypeScript", "Spring Boot", "Supabase", "Judge0"],
    repo: "https://github.com/Rishikanth-S007/CodeSync",
    demo: "https://code-sync-ivory-rho.vercel.app/rooms/K7M2QX/editor",
    preview: { url: "https://code-sync-ivory-rho.vercel.app/rooms/K7M2QX/editor", poster: "/previews/codesync.png", caption: "sample data · code-sync-ivory-rho.vercel.app" } },
  laws: { id: "laws", tone: "em", cat: "Machine learning · RAG", title: "LegalGPT",
    kind: "Indian law guide in English and Hindi · Independent project",
    short: "Plain-language answers on Indian law from a reviewed knowledge base, with a validated LLM layer for Hindi.",
    d1: "Describe a situation in English or Hindi and get the applicable BNS, BNSS or Labour Code sections, what to expect and what to do next, drawn from a reviewed knowledge base of 253 situations across 17 areas of law.",
    d2: "FastAPI service with keyword routing and ONNX embeddings, plus a Gemini layer whose answers are checked against the source record before they are shown; 119 backend tests, deployed on Render and Vercel.",
    stack: ["React", "FastAPI", "RAG", "Gemini", "pytest"],
    repo: "https://github.com/Rishikanth-S007/LegalGPT",
    demo: "https://legal-gpt-opal.vercel.app/local-law",
    preview: { url: "https://legal-gpt-opal.vercel.app/local-law?preview=1", poster: "/previews/legalgpt.png", caption: "live · legal-gpt-opal.vercel.app" } },
  dispute: { id: "dispute", tone: "em", cat: "Machine learning · Data", title: "DisputeGuard AI",
    kind: "Merchant chargeback defence · Razorpay AI Buildathon",
    short: "Evidence extraction and risk scoring behind a financial safety gate.",
    d1: "Prototype that generates synthetic dispute data for 100 historical cases, extracts evidence from customer chats and courier logs, and scores risk with logistic regression behind a financial safety gate.",
    d2: "Automated PDF dispute packets and a Streamlit review dashboard with manual override.",
    stack: ["Python", "FastAPI", "Streamlit", "scikit-learn"], repo: null, demo: null },
  attack: { id: "attack", tone: "em", cat: "Machine learning · Security", title: "Network Attack Forecasting",
    kind: "AI-based forecasting dashboard · Independent project",
    short: "Streamlit dashboard forecasting attacks from flow features with a trained world model.",
    d1: "Streamlit dashboard that forecasts network attacks from flow and packet-level features using a trained world model, with CSV upload.",
    d2: "Predictions mapped to MITRE ATT&CK stages, with response recommendations and explainability output.",
    stack: ["Python", "Streamlit", "Machine Learning"], repo: null, demo: null },
  medical: { id: "medical", tone: "am", cat: "UI · 3D", title: "Medical Visualization",
    kind: "Surgical imaging platform · Independent project",
    short: "Interactive 3D imaging with gesture and voice control.",
    d1: "DICOM and NIfTI imaging data converted into interactive 3D models with gesture and voice control.",
    d2: "Designed for real-world deployment constraints, including offline and low-resource device compatibility.",
    stack: ["Three.js", "WebGL", "MediaPipe"], repo: null, demo: null },
};

export const ORDER: Record<Role, string[]> = {
  swe: ["attendance", "devpulse", "shadow", "codesync", "laws", "dispute", "attack", "medical"],
  ds: ["attendance", "dispute", "laws", "shadow", "attack", "codesync", "devpulse", "medical"],
};

export const HERO: Record<Role, { tagline: string; chips: string[]; resumeLabel: string }> = {
  swe: {
    tagline: "I build full-stack applications with Java, Spring Boot and React: REST APIs, real-time systems and the interfaces on top.",
    chips: ["Java", "Spring Boot", "React", "FastAPI", "REST APIs", "MySQL"],
    resumeLabel: "Resume · SWE",
  },
  ds: {
    tagline: "I build machine learning systems in Python: risk scoring, attack forecasting and retrieval-augmented question answering, with dashboards people can use.",
    chips: ["Python", "scikit-learn", "RAG", "NLP", "Explainable AI", "FastAPI"],
    resumeLabel: "Resume · DS",
  },
};

export const STATS = [
  { v: "195+", l: "LeetCode solved · 20 Hard" },
  { v: "8.16", l: "CGPA · B.Tech AI & DS" },
  { v: "8", l: "Projects built" },
  { v: "2×", l: "NPTEL Elite" },
  { v: "2", l: "National hackathons" },
];

export const SKILLS: { label: string; cls: "sa" | "em" | "am" | "ne"; hex: string; chips: string[] }[] = [
  { label: "Backend & web services", cls: "sa", hex: "#7BA4F4", chips: ["Spring Boot", "FastAPI", "REST APIs", "Node.js"] },
  { label: "AI / ML", cls: "em", hex: "#46C49B", chips: ["Machine Learning", "NLP", "RAG", "LLMs", "Generative AI", "Computer Vision", "Explainable AI", "scikit-learn"] },
  { label: "Frontend & UI", cls: "am", hex: "#B39DF5", chips: ["React.js", "HTML5", "CSS3", "Three.js", "WebGL"] },
  { label: "Languages", cls: "ne", hex: NEUTRAL, chips: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "C++"] },
  { label: "Databases", cls: "ne", hex: NEUTRAL, chips: ["MongoDB", "MySQL", "Supabase"] },
  { label: "Foundations & tools", cls: "ne", hex: NEUTRAL, chips: ["DSA", "OOP", "OS", "System Design", "Git", "GitHub", "Docker", "Postman", "Streamlit"] },
];

export const JOURNEY = [
  { hex: "#46C49B", when: "2024 — 2028", title: "B.Tech, Artificial Intelligence & Data Science", org: "Sri Krishna College of Engineering and Technology, Coimbatore", meta: "CGPA 8.16 / 10" },
  { hex: NEUTRAL, when: "2023 — 2024", title: "Higher Secondary (12th)", org: "SSVM Vidhan Matric HSS", meta: "91.67%" },
  { hex: "#7BA4F4", when: "Oct — Nov 2026", title: "AI & Machine Learning Intern", org: "Airobosoft Products and Services LLP · built a face-recognition attendance system end to end (FastAPI + dlib, Node.js/MongoDB, React, Expo) and completed the Internsoft ML & AI course (60h)", meta: "Bangalore · On-site" },
  { hex: NEUTRAL, when: "May — Jun 2026", title: "Machine Learning virtual internship", org: "CodSoft · movie genre classification, credit card fraud detection, customer churn prediction", meta: "Virtual" },
];

export const RECOGNITION = [
  { tag: "Finalist · 2025", title: "Infinity AI Hackathon", meta: "Tredence & Databricks, Bangalore. A 24-hour live AI innovation challenge." },
  { tag: "National level · 2026", title: "Prince iSOLVE Hack'26", meta: "Chennai. A complete solution built in 12 hours across IoT, Smart Cities and Healthcare." },
  { tag: "NPTEL Elite", title: "Applied AI and Python", meta: "IIT Guwahati (78%) and IIT Madras, both Elite certificates." },
];

export const CERTS = [
  { name: "Internship — AI & ML", meta: "Airobosoft Products & Services · 2026" },
  { name: "NPTEL Elite — Applied AI", meta: "IIT Guwahati · 2026" },
  { name: "NPTEL Elite — Python", meta: "IIT Madras · 2025" },
  { name: "Introduction to Deep Learning", meta: "Infosys Springboard · 2026" },
  { name: "Explainable AI", meta: "Infosys Springboard · 2026" },
  { name: "Python for Data Science and Machine Learning Bootcamp", meta: "Udemy · 2026" },
  { name: "Machine Learning Fundamentals", meta: "Infosys Springboard · 2025" },
  { name: "Generative AI: Prompt Engineering Basics", meta: "IBM / Coursera · 2025" },
  { name: "Data Structures and Algorithms", meta: "Infosys Springboard · 2025" },
  { name: "Java 11 Essentials", meta: "Infosys Springboard · 2025" },
  { name: "Python Programming Fundamentals", meta: "Microsoft / Coursera · 2025" },
];
