export type LiveLink = { label: string; url: string };
export type RepoRef = { url: string; branch: string };
export type CloneGuide = { label: string; steps: string[] };
export type ApiEndpoint = {
  label: string;
  url: string;
  method?: string;
  note?: string;
};
export type EnvVar = {
  name: string;
  description: string;
  isSecret?: boolean;
};

export type ProductionComponent = {
  role: "frontend" | "backend" | "monorepo" | "other";
  title: string;
  repo?: RepoRef;
  liveLinks?: LiveLink[];
  contains: string[];
  excludes?: string[];
  clone?: CloneGuide;
};

export type ProductionProject = {
  slug: string;
  name: string;
  status: "live" | "repo-only" | "coming-soon";
  defaultOpen?: boolean;
  oneLiner: string;
  showcaseImage?: string;
  showcaseImageAlt?: string;
  talkTrack?: string;
  components: ProductionComponent[];
  architectureSummary?: string;
  architectureSteps?: string[];
  envVars?: EnvVar[];
  apiEndpoints?: ApiEndpoint[];
  notes?: { title: string; body: string }[];
};

export const productionShowcaseIntro = {
  title: "Production showcase",
  subtitle: "Live deployments, architecture, and repositories",
  framing:
    "Architecture notes, live links, and repositories for shipped web, AI, and mobile products. Expand any project to inspect its system flow, API surface, and setup steps.",
};

export const productionProjects: ProductionProject[] = [
  {
    slug: "lunglens",
    name: "LungLens",
    status: "live",
    defaultOpen: true,
    showcaseImage: "/showcase/lunglens.jpeg",
    showcaseImageAlt:
      "LungLens results view — chest X-ray with AI attention maps and pipeline model summary showing pneumonia analysis",
    oneLiner:
      "Frontend: github.com/Charleschtsoi/LungLens → live at lunglenshk.vercel.app · Backend: lunglens-backend → charleschtsoi-lunglens-backend.hf.space",
    talkTrack:
      "Full-stack AI product in production: Next.js on Vercel, BFF routes for async jobs, inference on Hugging Face — same PoC-to-production shape as enterprise work.",
    components: [
      {
        role: "frontend",
        title: "Frontend (Next.js app)",
        repo: {
          url: "https://github.com/Charleschtsoi/LungLens",
          branch: "main",
        },
        liveLinks: [
          {
            label: "Live app (Vercel)",
            url: "https://lunglenshk.vercel.app",
          },
          {
            label: "Upload flow",
            url: "https://lunglenshk.vercel.app/upload",
          },
          {
            label: "Pitch / demo page",
            url: "https://lunglenshk.vercel.app/pitch",
          },
        ],
        contains: [
          "UI, upload flow, results",
          "Next.js BFF routes (/api/analyze/jobs, /api/health, etc.)",
        ],
        excludes: [
          "Full ML weights or production inference (see backend repo)",
        ],
        clone: {
          label: "Clone frontend",
          steps: [
            "git clone https://github.com/Charleschtsoi/LungLens.git",
            "cd LungLens",
            "npm install",
            "cp .env.example .env.local",
            "npm run dev   # http://localhost:3000",
          ],
        },
      },
      {
        role: "backend",
        title: "Backend (production ML API)",
        repo: {
          url: "https://github.com/Charleschtsoi/lunglens-backend",
          branch: "main",
        },
        liveLinks: [
          {
            label: "Hugging Face Space (live API)",
            url: "https://charleschtsoi-lunglens-backend.hf.space",
          },
          {
            label: "HF Space settings / deploy",
            url: "https://huggingface.co/spaces/Charleschtsoi/lunglens-backend",
          },
        ],
        contains: [
          "FastAPI server, model loaders",
          "POST /api/v1/analyze",
          "Async jobs: POST/GET /api/v1/analyze/jobs",
          "Health endpoints",
        ],
        clone: {
          label: "Clone backend",
          steps: [
            "git clone https://github.com/Charleschtsoi/lunglens-backend.git",
            "cd lunglens-backend",
            "python3 -m venv .venv && source .venv/bin/activate",
            "pip install -r requirements.txt",
            "uvicorn main:app --host 127.0.0.1 --port 7861",
          ],
        },
      },
    ],
    architectureSummary: "Browser talks to Vercel; BFF proxies and polls the Hugging Face inference API.",
    architectureSteps: [
      "Browser → https://lunglenshk.vercel.app",
      "Vercel BFF (/api/analyze/jobs + polling)",
      "→ https://charleschtsoi-lunglens-backend.hf.space",
    ],
    envVars: [
      {
        name: "BACKEND_API_BASE_URL",
        description:
          "https://charleschtsoi-lunglens-backend.hf.space (configured in Vercel)",
      },
      {
        name: "BACKEND_API_KEY",
        description:
          "Server-only shared secret authenticating Vercel BFF requests to the Hugging Face Space",
        isSecret: true,
      },
    ],
    apiEndpoints: [
      {
        label: "Health (quick)",
        url: "https://charleschtsoi-lunglens-backend.hf.space/healthz",
      },
      {
        label: "Health (models)",
        url: "https://charleschtsoi-lunglens-backend.hf.space/health",
      },
      {
        label: "Async analyze (submit)",
        method: "POST",
        url: "https://charleschtsoi-lunglens-backend.hf.space/api/v1/analyze/jobs",
      },
      {
        label: "Async analyze (poll)",
        method: "GET",
        url: "https://charleschtsoi-lunglens-backend.hf.space/api/v1/analyze/jobs/{job_id}",
      },
      {
        label: "Sync analyze (legacy/local)",
        method: "POST",
        url: "https://charleschtsoi-lunglens-backend.hf.space/api/v1/analyze",
      },
    ],
    notes: [
      {
        title: "Repository separation",
        body:
          "Inference workloads and model weights live in the dedicated lunglens-backend FastAPI service on Hugging Face Spaces, keeping the Next.js frontend deployment lightweight on Vercel.",
      },
    ],
  },
  {
    slug: "art-globe",
    name: "Art Globe",
    status: "live",
    showcaseImage: "/showcase/art-globe-social-preview-v2.jpg",
    showcaseImageAlt:
      "Art Globe preview showing an interactive Earth visualization with museum artwork markers across regions",
    oneLiner:
      "Interactive global art discovery experience with map-based exploration — live on Vercel with source available on GitHub.",
    talkTrack:
      "A visual web experience that maps artworks and artists geographically for exploratory storytelling — useful proof of product thinking plus frontend execution.",
    components: [
      {
        role: "frontend",
        title: "Frontend (interactive web app)",
        repo: {
          url: "https://github.com/Charleschtsoi/Art_Globe",
          branch: "main",
        },
        liveLinks: [
          {
            label: "Live app (Vercel)",
            url: "https://art-globe.vercel.app/",
          },
          {
            label: "GitHub repository",
            url: "https://github.com/Charleschtsoi/Art_Globe",
          },
        ],
        contains: [
          "Interactive globe-based exploration UI",
          "Artwork and artist discovery by geography",
          "Production deployment for live demo access",
        ],
      },
    ],
    architectureSummary: "Browser-only interactive frontend deployed on Vercel.",
    architectureSteps: ["Browser → https://art-globe.vercel.app/ (Vercel deployment)"],
  },
  {
    slug: "hermes",
    name: "Hermes (ExpiryScanner)",
    status: "repo-only",
    oneLiner:
      "github.com/Charleschtsoi/Hermes — React Native + Expo mobile app with barcode scanning, GPT-4o-mini product analysis, and Supabase backend.",
    talkTrack:
      "Full mobile product loop: camera scan → AI identification → shelf-life estimation → push notifications. Same product discipline as enterprise, at app scale.",
    components: [
      {
        role: "frontend",
        title: "React Native / Expo app",
        repo: {
          url: "https://github.com/Charleschtsoi/Hermes",
          branch: "main",
        },
        contains: [
          "Barcode scanning (EAN13, UPC, QR)",
          "AI product analysis via OpenAI GPT-4o-mini",
          "Supabase auth, inventory, and push notifications",
        ],
        clone: {
          label: "Clone",
          steps: [
            "git clone https://github.com/Charleschtsoi/Hermes.git",
            "cd Hermes",
            "npm install",
            "npx expo start",
          ],
        },
      },
    ],
  },
  {
    slug: "ai-agent-xray",
    name: "AI Agent X-Ray",
    status: "repo-only",
    oneLiner:
      "github.com/Charleschtsoi/ai-agent-xray — Interactive visualization of LLM tool-calling flow with guardrail toggles.",
    talkTrack:
      "Side-by-side chat and x-ray panel showing agent steps — tool routing, token usage, guardrails. Built to explain agent architecture to non-engineering stakeholders.",
    components: [
      {
        role: "frontend",
        title: "Single-file interactive demo",
        repo: {
          url: "https://github.com/Charleschtsoi/ai-agent-xray",
          branch: "main",
        },
        contains: [
          "Chat + tool-calling flow visualization",
          "Guardrail toggle demo",
          "Token and step-by-step x-ray panel",
        ],
        clone: {
          label: "Open locally",
          steps: [
            "git clone https://github.com/Charleschtsoi/ai-agent-xray.git",
            "cd ai-agent-xray",
            "open ai-agent-xray.html   # or serve with any static server",
          ],
        },
      },
    ],
  },
  {
    slug: "product-tax-deduction-log",
    name: "Product Tax Deduction Log",
    status: "live",
    defaultOpen: false,
    showcaseImage: "/showcase/hk-tax-deduction-log-screenshot.png",
    showcaseImageAlt:
      "HK Tax Deduction Log app listing preview with icon and title in the Hong Kong App Store",
    oneLiner:
      "React Native + Expo mobile app for tracking tax-deductible expenses — now live on the Hong Kong Apple App Store.",
    talkTrack:
      "A production mobile app now live in the Hong Kong App Store. It helps users capture and organize deductible expenses throughout the tax year.",
    components: [
      {
        role: "frontend",
        title: "React Native / Expo app",
        liveLinks: [
          {
            label: "Hong Kong App Store listing",
            url: "https://apps.apple.com/hk/app/%E6%89%A3%E7%A8%85%E7%B0%BF/id6784724157?uo=4",
          },
        ],
        contains: [
          "Product purchase logging",
          "Tax deduction tracking and categorisation",
          "Live in Hong Kong Apple App Store",
        ],
      },
    ],
    notes: [{ title: "Region", body: "Published on the Hong Kong Apple App Store." }],
  },
  {
    slug: "resume",
    name: "Career Portfolio & Interactive Resume (this site)",
    status: "live",
    oneLiner:
      "Next.js 16 + React 19 portfolio live at charleschtsoi.vercel.app — scannable one-page CV, interactive interview presenter mode, and production architecture showcase.",
    talkTrack:
      "Built for both asynchronous recruiter screening and live interview screen-sharing — single-page printable CV, keyboard-driven presenter mode, and dynamic OG previews.",
    components: [
      {
        role: "frontend",
        title: "Next.js 16 App Router site (Vercel)",
        repo: {
          url: "https://github.com/Charleschtsoi/resume",
          branch: "main",
        },
        liveLinks: [
          {
            label: "Live site (Vercel)",
            url: "https://charleschtsoi.vercel.app",
          },
          {
            label: "Interview presenter mode",
            url: "https://charleschtsoi.vercel.app/story?present=1",
          },
        ],
        contains: [
          "Scannable, print-ready one-page CV homepage",
          "Recruiter AI JD Fit & Q&A Assistant grounded in Resume + live GitHub + Medium",
          "Keyboard-navigable Career Story with Presenter Mode (?present=1)",
          "Selected Work, Production Showcase, and Medium writing feed with archive fallback",
          "Dynamic Open Graph image generation, sitemap, and Person JSON-LD",
        ],
        clone: {
          label: "Clone & run locally",
          steps: [
            "git clone https://github.com/Charleschtsoi/resume.git",
            "cd resume",
            "npm ci",
            "npm run dev   # http://localhost:3000",
          ],
        },
      },
    ],
    architectureSummary:
      "Static + server-rendered Next.js 16 App Router deployment on Vercel with live GitHub & Medium knowledge sync for the Recruiter AI assistant.",
    architectureSteps: [
      "Browser → https://charleschtsoi.vercel.app (Vercel Edge)",
      "/api/recruiter-chat → Resume + GitHub API + Medium feed → OpenAI / Gemini / Grounded Engine",
      "/api/medium → Medium feed + local archive merge (1h SWR cache)",
    ],
  },
];
