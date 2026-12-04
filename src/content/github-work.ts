import { profile } from "@/content/resume";

export type WorkPillar = "ai" | "product" | "architecture";

export type WorkProject = {
  id: string;
  name: string;
  repoUrl?: string;
  secondaryRepoUrl?: string;
  productionSlug?: string;
  liveUrl?: string;
  language?: string;
  stars?: number;
  pillar: WorkPillar;
  /** One-line headline */
  headline: string;
  /** Problem context */
  problem?: string;
  /** What was built / what it does */
  built: string;
  /** Measurable or factual outcome */
  outcome?: string;
  /** Role on the project */
  role: string;
  /** Tech stack summary */
  stack?: string;
  /** Optional speaker note for presenter mode */
  talkTrack?: string;
  tags: string[];
  achievement?: "Shipped" | "In Progress" | "Side Project";
  status?: "live" | "coming-soon" | "enterprise";
};

export const githubProfileUrl = `${profile.links.github}?tab=repositories`;

export const githubWorkIntro = {
  title: "Selected work",
  subtitle: "Problem → what was built → outcome",
  framingParagraph:
    "Enterprise systems and solo-shipped products across AI, mobile, and event-driven architecture — each grounded in role scope, technical stack, and measurable outcome.",
  openingScript:
    "Here’s a selection of work I’ve delivered — spanning enterprise AI and architecture initiatives alongside production products I’ve built end to end.",
  closingScript:
    "Happy to dive deeper into any of these — architecture trade-offs, stakeholder alignment, or how these patterns apply to your roadmap.",
};

export const workPillars: Record<
  WorkPillar,
  { title: string; description: string }
> = {
  ai: {
    title: "AI & machine learning",
    description: "Production agents and full-stack ML products",
  },
  product: {
    title: "Product & apps",
    description: "Mobile and consumer products — PoC to live",
  },
  architecture: {
    title: "Systems & architecture",
    description: "Event-driven, edge, and enterprise delivery",
  },
};

export const featuredProjects: WorkProject[] = [
  {
    id: "lunglens",
    name: "LungLens",
    repoUrl: "https://github.com/Charleschtsoi/LungLens",
    secondaryRepoUrl: "https://github.com/Charleschtsoi/lunglens-backend",
    productionSlug: "lunglens",
    liveUrl: "https://lunglenshk.vercel.app",
    language: "Next.js + Python",
    pillar: "ai",
    achievement: "Shipped",
    status: "live",
    headline: "Full-stack AI health literacy tool — live in production",
    role: "Solo builder — product design, frontend, backend, and deployment",
    stack: "Next.js (Vercel) + FastAPI + Hugging Face Inference API",
    problem:
      "Patients struggle to understand chest X-ray results in plain language.",
    built:
      "Bilingual (EN/繁中/簡中) educational tool that helps patients understand chest X-ray results. Users upload X-ray images for anatomy-focused, plain-language educational explanations with clear non-diagnostic guardrails.",
    outcome: "Live in production at lunglenshk.vercel.app",
    talkTrack:
      "End-to-end AI/ML product designed and shipped solo — Next.js BFF async job polling on Vercel paired with FastAPI inference on Hugging Face.",
    tags: ["ML", "LLM", "Production"],
  },
  {
    id: "aahk-llm-monitoring-agent",
    name: "AAHK LLM Monitoring Agent",
    pillar: "ai",
    achievement: "Shipped",
    status: "enterprise",
    headline: "Automated infrastructure health reporting for senior management",
    role: "Product lead — requirements, solution design, and vendor delivery",
    stack: "Power Automate + Dynatrace API + ServiceNow",
    problem:
      "Senior management relied on manual monthly infrastructure health reports across 63 production systems (CPU, RAM, downtime).",
    built:
      "LLM-based monitoring agent integrating Dynatrace telemetry and ServiceNow incident records through Power Automate into structured executive health reports.",
    outcome:
      "Cut monthly report preparation across 63 production systems from ~4 hours to 20 minutes per system",
    talkTrack:
      "Enterprise AI delivery at AAHK — owned requirements, data integration design, governance checks, and vendor delivery.",
    tags: ["LLM Agents", "Enterprise", "AAHK"],
  },
  {
    id: "cathay-mobile",
    name: "Cathay Pacific Mobile App",
    pillar: "product",
    achievement: "Shipped",
    status: "enterprise",
    headline: "Airline mobile app — lifecycle ownership over six years",
    role: "Product Manager / Product Owner",
    stack: "Mobile app integrated with legacy Passenger Service Systems (PSS)",
    problem:
      "Cathay needed a modern mobile experience wired reliably into legacy Passenger Service Systems (PSS).",
    built:
      "Owned product roadmap, backlog, stakeholder alignment, and XML/JSON integration contracts between the mobile frontend, legacy PSS, and the revamped NotiFLY notification platform.",
    outcome: "Grew monthly active users from ~10,000 to ~120,000 (12× growth)",
    talkTrack:
      "Six years of continuous lifecycle ownership — scaling adoption 12× while modernising core airline messaging and backend integrations.",
    tags: ["Product", "Mobile", "Cathay"],
  },
  {
    id: "hkjc-solace",
    name: "HKJC Solace Migration",
    pillar: "architecture",
    achievement: "Shipped",
    status: "enterprise",
    headline: "Event-driven messaging for regulated real-time systems",
    role: "IT Solutions Analyst / Technical Product Lead",
    stack: "Solace Event Mesh (Pub/Sub)",
    problem:
      "Core racing infrastructure depended on traditional REST APIs under high-concurrency real-time betting peaks.",
    built:
      "Designed and migrated core data flows from REST APIs to Solace event-based Pub/Sub messaging with strict security-key protocols and latency/throughput sizing.",
    outcome:
      "Real-time event-driven dissemination operating with zero-downtime compliance",
    talkTrack:
      "High-concurrency regulated systems — migrating REST to Solace Event Mesh while balancing latency, throughput, and strict compliance.",
    tags: ["Event-Driven", "Solace", "HKJC"],
  },
  {
    id: "apple-docserverless",
    name: "Apple docserverless",
    pillar: "architecture",
    achievement: "Shipped",
    status: "enterprise",
    headline: "Edge computing for numerical workloads",
    role: "Engineering Project Manager (Specialized Consultant)",
    stack: "Edge / serverless — numerical computation on user devices",
    problem:
      "Server-side numerical computation added latency and backend scaling overhead for collaborative documents.",
    built:
      "Coordinated engineering delivery for docserverless and iWork serverless migration — driving architectural reviews, cross-team API dependency mapping (CoreML, UI, QA), and WWDC release readiness.",
    outcome:
      "Shifted numerical workloads to edge devices and improved backend auto-scaling",
    talkTrack:
      "Applied Apple-grade architectural review discipline and cross-team dependency tracking to move heavy compute to user devices.",
    tags: ["Edge Computing", "Apple", "Serverless"],
  },
  {
    id: "tax-deduction-log",
    name: "HK Tax Deduction Log (扣稅簿)",
    language: "React Native + Expo",
    pillar: "product",
    achievement: "Shipped",
    status: "live",
    liveUrl:
      "https://apps.apple.com/hk/app/%E6%89%A3%E7%A8%85%E7%B0%BF/id6784724157?uo=4",
    productionSlug: "product-tax-deduction-log",
    headline: "Personal tax-deduction tracker — live on the Hong Kong App Store",
    role: "Solo builder — design, implementation, and App Store release",
    stack: "React Native + Expo (iOS)",
    problem:
      "Hong Kong taxpayers scatter receipts and deductible expense records throughout the year, making annual filing error-prone.",
    built:
      "Mobile app for capturing, categorizing, and summarizing tax-deductible purchases across the Hong Kong tax year.",
    outcome: "Published and live on the Hong Kong Apple App Store",
    talkTrack:
      "Full solo consumer shipping cycle — from problem scoping and UX design through App Store review and live release.",
    tags: ["iOS", "App Store", "Mobile"],
  },
];

export const optionalProjects: WorkProject[] = [
  {
    id: "art-globe",
    name: "Art Globe",
    repoUrl: "https://github.com/Charleschtsoi/Art_Globe",
    liveUrl: "https://art-globe.vercel.app/",
    productionSlug: "art-globe",
    language: "Next.js + Interactive Map",
    pillar: "product",
    achievement: "Shipped",
    status: "live",
    headline: "Interactive global art discovery map — live on Vercel",
    role: "Solo builder",
    stack: "Interactive web visualization deployed on Vercel",
    built:
      "Geographic exploration experience mapping artworks and artists across regions for visual discovery and storytelling.",
    outcome: "Live at art-globe.vercel.app",
    tags: ["Interactive UI", "Frontend", "Live"],
  },
  {
    id: "north-star",
    name: "北辰 (North Star)",
    pillar: "product",
    achievement: "In Progress",
    status: "coming-soon",
    headline: "Modern Bazi / ZiWei astrology app for iOS",
    role: "Solo founder — product design, architecture, and development",
    stack: "React Native (iOS)",
    built:
      "Designing a clean, modern mobile experience for Chinese astrology (Bazi / ZiWei) with user stories and core flows mapped ahead of iOS build.",
    outcome: "Design phase — active build",
    tags: ["In Progress", "Mobile", "iOS"],
  },
  {
    id: "hermes",
    name: "Hermes (ExpiryScanner)",
    repoUrl: "https://github.com/Charleschtsoi/Hermes",
    productionSlug: "hermes",
    language: "React Native + Expo",
    stars: 3,
    pillar: "product",
    achievement: "Side Project",
    headline: "Barcode + AI shelf-life tracking mobile app",
    role: "Solo builder",
    stack: "React Native + Expo + GPT-4o-mini + Supabase",
    built:
      "End-to-end mobile loop: barcode scanning, GPT-4o-mini product identification, Supabase inventory storage, and expiry push notifications.",
    tags: ["App Dev", "GenAI", "Mobile"],
  },
  {
    id: "ai-agent-xray",
    name: "AI Agent X-Ray",
    repoUrl: "https://github.com/Charleschtsoi/ai-agent-xray",
    productionSlug: "ai-agent-xray",
    language: "HTML + JS",
    pillar: "ai",
    achievement: "Side Project",
    headline: "Interactive LLM tool-calling and guardrail visualizer",
    role: "Solo builder",
    built:
      "Side-by-side chat and x-ray inspector exposing tool routing, token usage, and guardrail toggles to make agent architecture clear for stakeholders.",
    tags: ["LLM Agents", "AI", "Architecture"],
  },
  {
    id: "localLLM",
    name: "localLLM",
    repoUrl: "https://github.com/Charleschtsoi/localLLM",
    language: "Python",
    stars: 2,
    pillar: "ai",
    achievement: "Side Project",
    headline: "Local LLM benchmarking and evaluation harness",
    role: "Solo builder",
    built:
      "Hands-on local model testing for latency, hardware footprint, and output quality to ground vendor and build-vs-buy evaluations.",
    tags: ["ML", "LLM", "Evaluation"],
  },
];

export const githubBridge = {
  text: "Selected work: LungLens, AAHK LLM agent, Cathay mobile, HKJC Solace, Apple docserverless, HK Tax Deduction Log — see the Work page",
  href: "/work",
};
