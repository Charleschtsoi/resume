export const profile = {
  name: "Charles Tsoi",
  title: "AI · Machine Learning · App Development",
  tagline:
    "14 years bridging business strategy, systems architecture, and engineering delivery — now building production AI agents, ML products, and mobile apps.",
  location: "Hong Kong",
  languages: ["English", "Cantonese", "Mandarin"],
  email: "charleschtsoi@gmail.com",
  siteUrl: "https://charleschtsoi.vercel.app",
  links: {
    linkedin: "https://linkedin.com/in/charleschtsoi/",
    github: "https://github.com/Charleschtsoi",
    medium: "https://medium.com/@charleschtsoi",
  },
  proofLine: "AI · ML · App Development · Apple · Accenture · AAHK",
  currentOccupation: "Assistant Manager, IT",
  yearsExperience: 14,
  careerSpan: "2012 – 2026",
  interviewerSubline:
    "Enterprise AI agents, event-driven architecture, and end-to-end product delivery across Tier-1 organizations.",
  ctaTagline:
    "Open to senior product, solutions architecture, and AI engineering collaborations or full-time roles.",
  availabilityLine:
    "Available for AI, machine learning, and mobile app initiatives — from architectural PoC through production launch.",
  seoTitle: "AI, Machine Learning & App Development",
  seoDescription:
    "Charles Tsoi — 14 years in enterprise delivery across Apple, Airport Authority Hong Kong, HKJC, Accenture, and Cathay Pacific. Production LLM agents, ML products, and mobile apps.",
};

export const impactHighlights = [
  {
    value: "14 yrs",
    label: "Enterprise delivery",
    detail: "Apple · AAHK · HKJC · Accenture · Cathay",
  },
  {
    value: "4h → 20m",
    label: "AI ops reporting",
    detail: "LLM monitoring agent across 63 AAHK systems",
  },
  {
    value: "~80%",
    label: "Faster query time",
    detail: "10-week agentic AI PoC in testing",
  },
  {
    value: "12×",
    label: "Mobile MAU growth",
    detail: "Cathay Pacific app (~10k → ~120k)",
  },
] as const;

export type ChapterMetric = {
  value: string;
  label: string;
};

export type NarrativeChapter = {
  id: string;
  label: string;
  period?: string;
  headline: string;
  subheadline?: string;
  openingLine?: string;
  paragraphs: string[];
  highlights?: string[];
  metrics?: ChapterMetric[];
  theme: "dark" | "light";
};

export const coreStrengths = {
  title: "What I can contribute",
  bullets: [
    "AI & ML: LungLens in production; AAHK LLM monitoring agent for 63 production systems (~4 hours → 20 minutes of report prep per system); agentic AI proof of concept (~80% less manual query time in testing)",
    "Product: Fourteen years across Apple, HKJC, Cathay, AAHK — Cathay mobile MAU ~10k → ~120k (12x) during my ownership",
    "Architecture: Solace event-driven work at HKJC; docserverless edge compute at Apple",
    "Building now: 北辰 (North Star) astrology app for iOS; writing on GenAI systems on Medium",
  ],
};

export const presenterChapterOrder = [
  "hero",
  "cathay",
  "bridge",
  "apple",
  "aahk",
  "fit",
  "why-fit",
] as const;

export const narrativeChapters: NarrativeChapter[] = [
  {
    id: "hero",
    label: "Thread",
    headline: "A consistent thread.",
    subheadline: "Product → architecture → AI",
    openingLine:
      "Thanks for having me. Here's a short version of how I got here — on paper it can look like a few jumps, but there's a fairly consistent thread.",
    paragraphs: [
      "The thread is this: over fourteen years I've moved from digital product delivery, to systems architecture, to AI — usually sitting between business stakeholders and engineering teams, helping translate what one side needs into what the other side builds.",
    ],
    theme: "dark",
  },
  {
    id: "cathay",
    label: "Cathay",
    period: "2012 – 2018",
    headline: "Six years at Cathay Pacific.",
    subheadline: "Where product ownership fundamentals took root",
    paragraphs: [
      "I started at Cathay Pacific — six years as a Product Owner on their mobile app and NotiFLY flight notification platform. During that time the app grew from roughly 10,000 to 120,000 monthly active users. That's where I learned backlog discipline, stakeholder negotiation, and how to integrate new frontends with older backends like Passenger Service Systems (PSS).",
      "Six years at one company also taught me what it means to own a product across its lifecycle — not only launch, but maintain and evolve it.",
    ],
    metrics: [
      { value: "12×", label: "Mobile MAU growth (~10k → ~120k)" },
      { value: "6 years", label: "Lifecycle ownership" },
      { value: "NotiFLY", label: "Modernised flight notifications" },
    ],
    highlights: [
      "Product ownership on Cathay Pacific Mobile App — MAU ~10,000 → ~120,000 (12×)",
      "Defined XML/JSON structures integrating mobile frontend with legacy Passenger Service Systems (PSS)",
      "Helped revamp NotiFLY — migrated legacy flight notifications toward a modern messaging architecture",
    ],
    theme: "light",
  },
  {
    id: "bridge",
    label: "HKJC & Accenture",
    period: "2019 – 2022",
    headline: "Regulated systems. Careful architecture.",
    subheadline: "HKJC + Accenture",
    paragraphs: [
      "From there I moved through HKJC and Accenture. At Jockey Club, I worked on a Solace migration — moving core infrastructure from traditional REST APIs toward event-based messaging for real-time, high-concurrency betting in a regulated environment.",
      "At Accenture, I spent more time on the architecture side — defining Swagger API contracts and helping mobile squads shift from feature factories toward value-driven delivery.",
    ],
    metrics: [
      { value: "Solace", label: "REST → event-based messaging (HKJC)" },
      { value: "20%", label: "Less integration rework (API contracts)" },
      { value: "Zero downtime", label: "Regulated real-time systems" },
    ],
    highlights: [
      "Solace migration at HKJC — traditional APIs toward event-based messaging for real-time odds",
      "API contracts (Swagger) reducing integration rework by ~20% (Accenture)",
      "Helped shift mobile squads from feature factory toward value-driven architecture",
    ],
    theme: "light",
  },
  {
    id: "apple",
    label: "Apple",
    period: "2022 – 2024",
    headline: "A standard, not only a technology.",
    subheadline: "iWork serverless · Genmoji delivery",
    paragraphs: [
      "Then Apple — two years as Engineering Project Manager, including work on docserverless (an edge-compute initiative moving numerical computation from server-side to user devices). What I took from Apple wasn't only a technology — it was a bar for how carefully decisions were reviewed, dependencies mapped, and releases evidenced.",
      "After Apple, I spent six months consulting independently with SMEs and startups on Python, n8n, and LLM workflow automation — bridging straight into enterprise AI delivery.",
    ],
    metrics: [
      { value: "Edge", label: "docserverless — compute on devices" },
      { value: "Serverless", label: "iWork backend migration" },
      { value: "Genmoji", label: "Cross-team API delivery" },
    ],
    highlights: [
      "docserverless — numerical computation moved from server-side to edge user devices",
      "Partnered on iWork backend serverless migration — architectural reviews & dependency mapping",
      "Helped unblock API dependencies across CoreML, UI Engineering, and QA for WWDC releases",
      "Sept 2024 – Feb 2025: Independent consulting on Python, n8n, and LLM workflow automation",
    ],
    theme: "light",
  },
  {
    id: "aahk",
    label: "AAHK",
    period: "2025 – Present",
    headline: "AI in production. Scope as a skill.",
    subheadline: "Airport Authority Hong Kong · Assistant Manager, IT",
    paragraphs: [
      "At Airport Authority Hong Kong I lead product design and vendor delivery for LLM-based agents in production, conduct vendor technical due diligence, and keep scope grounded in measurable outcomes. One example: an infrastructure monitoring agent (Power Automate + Dynatrace + ServiceNow) that automated monthly health reporting for 63 production systems, cutting preparation from about 4 hours to 20 minutes per system. I also ran a 10-week agentic AI proof of concept — capacity-planning and report agents — that cut manual query time by about 80% in testing.",
    ],
    metrics: [
      { value: "4h → 20m", label: "Health report prep per system (63 systems)" },
      { value: "~80%", label: "Less manual query time in PoC testing" },
      { value: "10 weeks", label: "Capacity planning AI proof of concept" },
    ],
    highlights: [
      "Product design and vendor delivery for an LLM monitoring agent — health reporting for 63 systems cut from ~4 hours to 20 minutes per system",
      "Agentic AI proof of concept (capacity planning + report agents) — ~80% less manual query time in testing",
      "Vendor technical due diligence on Microsoft ecosystem — API, security, scalability",
      "Delivery support on a new Insurance System — legacy mainframe to cloud migration",
      "Hands-on: LungLens live at lunglenshk.vercel.app & HK Tax Deduction Log on the App Store",
    ],
    theme: "light",
  },
  {
    id: "fit",
    label: "Education",
    period: "Education & momentum",
    headline: "Still learning.",
    subheadline: "CUHK MSc · Continuous learning",
    paragraphs: [
      "I'm finishing my MSc in Information & Technology Management at CUHK, focusing coursework on AI, data science, and system design so hands-on engineering rigor backs up the product and architecture decisions I make every day.",
      "Enterprise delivery experience paired with formal study in data science and shipping side products keeps my judgement sharp across product, architecture, and AI initiatives.",
    ],
    highlights: [
      "MSc IT Management, CUHK — focus: Data Science, AI, System Design (Expected Q1 2027)",
      "Certifications: PMP, PSPO I, PSM I, Solace Certified Event-Driven Architecture Practitioner",
      "Hands-on production builds (LungLens, Art Globe, HK Tax Deduction Log) keep skills sharp alongside formal study",
    ],
    theme: "light",
  },
];

export const skillCategories = [
  {
    title: "Architecture & Integration",
    items: [
      "API Design (REST/JSON)",
      "Event-Driven Architecture (Pub/Sub)",
      "Microservices & Serverless (Cloud Functions)",
      "System Integration (SAP Hybris, PSS)",
    ],
  },
  {
    title: "Data & Messaging",
    items: [
      "Solace Event Mesh",
      "SQL",
      "Generative AI (LLM Agents)",
      "Data Visualization",
    ],
  },
  {
    title: "Methodologies",
    items: [
      "Agile/Scrum",
      "SDLC",
      "CI/CD Pipelines",
      "Vendor Technical Evaluation",
    ],
  },
  {
    title: "Tools",
    items: ["Python", "Tableau", "JIRA", "Confluence", "Splunk", "Postman"],
  },
];

export type ExperienceEntry = {
  company: string;
  role: string;
  location: string;
  period: string;
  /** One-line outcome for the homepage CV scan */
  scan: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Airport Authority Hong Kong",
    role: "Assistant Manager, IT",
    location: "Hong Kong",
    period: "Mar 2025 – Present",
    scan: "LLM monitoring agent for 63 production systems (~4h → 20m report prep each); agentic AI PoC with ~80% less manual query time in testing.",
    bullets: [
      "Product design and vendor delivery for an LLM-based monitoring agent (Power Automate + Dynatrace API + ServiceNow) that automated monthly health reporting for 63 production systems — preparation cut from about 4 hours to 20 minutes per system.",
      "Ran a 10-week agentic AI proof of concept (capacity-planning and report agents) — owned requirements, data cleansing, and the security check; manual query time fell by about 80% in testing.",
      "Architectural assessments of Microsoft ecosystem vendors — API capabilities, security protocols, scalability limits.",
      "Supporting end-to-end technical delivery of a new Insurance System; data migration from legacy mainframes to cloud workflows.",
    ],
  },
  {
    company: "Independent Consultant",
    role: "Technical Consulting & AI Automation",
    location: "Hong Kong",
    period: "Sept 2024 – Feb 2025",
    scan: "Requirements, workflow design, and automation prototypes for SMEs and startups using Python, n8n, and LLMs.",
    bullets: [
      "Delivered requirements discovery, workflow design, automation prototypes, build oversight, and handover for SME and startup clients using Python, n8n, and LLM integrations.",
    ],
  },
  {
    company: "Apple",
    role: "Engineering Project Manager (Specialized Consultant)",
    location: "Hong Kong",
    period: "Oct 2022 – Sept 2024",
    scan: "Worked on docserverless — numerical computation moved from server-side to edge devices.",
    bullets: [
      "Worked on the docserverless project — moved numerical computation from server-side to edge user devices.",
      "Partnered with Engineering Leads on iWork backend serverless migration; facilitated architectural reviews and dependency mapping.",
      "Helped unblock API dependency risks between CoreML, UI Engineering, and QA for WWDC releases.",
    ],
  },
  {
    company: "Accenture",
    role: "Business & Integration Architecture Specialist",
    location: "Hong Kong",
    period: "Aug 2021 – Sept 2022",
    scan: "Defined API contracts (Swagger), reducing integration rework by about 20%.",
    bullets: [
      "Translated business requirements into technical user stories and defined API contracts (Swagger), reducing integration rework by 20%.",
      "Shifted two mobile development squads from feature factory to value-driven architectural approach.",
    ],
  },
  {
    company: "The Hong Kong Jockey Club",
    role: "IT Solutions Analyst (Horse Racing)",
    location: "Hong Kong",
    period: "May 2019 – July 2021",
    scan: "Worked on Solace migration — REST APIs toward event-based messaging for real-time odds.",
    bullets: [
      "Worked on Solace migration — moved core infrastructure from traditional REST APIs toward event-based messaging for real-time odds and high-concurrency betting.",
      "Conducted feasibility studies for high-volume solutions; analyzed latency vs throughput trade-offs.",
      "Defined technical specs for Critical Information Dissemination APIs with strict security key protocols.",
    ],
  },
  {
    company: "A.S. Watson Group",
    role: "Senior Business Analyst (eLab)",
    location: "Hong Kong",
    period: "Oct 2018 – May 2019",
    scan: "Supported technical rollout of Watsons Vietnam e-commerce site and mobile app.",
    bullets: [
      "Supported technical rollout of Watsons Vietnam flagship e-commerce site (watsons.vn) and mobile app.",
      "Technical gatekeeper for production — coordinated APAC deployments during high-traffic campaigns.",
    ],
  },
  {
    company: "Cathay Pacific Airways",
    role: "Product Owner / Assistant Digital Manager",
    location: "Hong Kong",
    period: "Nov 2012 – Sept 2018",
    scan: "Product ownership on the Cathay Pacific mobile app — MAU ~10,000 → ~120,000 (12x).",
    bullets: [
      "Product ownership on Cathay Pacific Mobile App — MAU ~10,000 → ~120,000 (12x); defined XML/JSON structures integrating mobile frontend with legacy PSS.",
      "Helped revamp NotiFLY — migrated legacy notification system toward a modern messaging architecture.",
    ],
  },
];

export const education = [
  {
    school: "The Chinese University of Hong Kong (CUHK)",
    degree: "Master of Science in Information & Technology Management (MScITM)",
    period: "Expected Q1 2027",
    focus: "Data Science, AI, System Design, Strategic IT Management",
  },
  {
    school: "Lingnan University",
    degree: "Master & Bachelor of Philosophy",
    period: "",
    focus: "",
  },
];

export const certifications = [
  "Solace Certified Event Driven Architecture Practitioner",
  "Project Management Professional (PMP)",
  "Professional Scrum Master (PSM I)",
  "Professional Scrum Product Owner (PSPO I)",
];

export const chapterIds = narrativeChapters.map((c) => c.id);

export const navLinks = [
  { href: "/", label: "Resume" },
  { href: "/story", label: "Story" },
  { href: "/work", label: "Work" },
  { href: "/showcase", label: "Showcase" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/story", label: "Story" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/work", label: "Work" },
  { href: "/showcase", label: "Showcase" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

/** Compact skill line for the homepage CV */
export const homeSkills = [
  "API design",
  "Event-driven architecture",
  "LLM agents",
  "Product management",
  "Agile / Scrum",
  "Python",
  "Next.js",
  "Solace",
  "Vendor evaluation",
  "System integration",
];
