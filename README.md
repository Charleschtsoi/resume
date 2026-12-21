# Charles Tsoi — Career Portfolio & Interactive Resume

**Live site:** [charleschtsoi.vercel.app](https://charleschtsoi.vercel.app) · **Presenter mode:** [`/story?present=1`](https://charleschtsoi.vercel.app/story?present=1) · **Resume PDF:** [`/resume.pdf`](https://charleschtsoi.vercel.app/resume.pdf)

An editorial, recruiter-friendly career portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Motion**. Designed for two distinct stages of the interview process:

1. **Asynchronous screening** — A scannable, print-ready one-page CV (`/`) with headline impact metrics, shipped product links, and one-click PDF download.
2. **Live interview walkthroughs** — A keyboard-navigable career narrative (`/story?present=1`) with Presenter Mode controls and deep-dive architecture views (`/work`, `/showcase`).

---

## For Interviewers & Hiring Managers

### 30-Second Snapshot

**14 years** bridging business strategy, systems architecture, and engineering delivery across Hong Kong Tier-1 organizations — now focused on **production LLM agents, machine learning products, and mobile apps**.

- **Location:** Hong Kong · **Languages:** English, Cantonese, Mandarin
- **Education:** MSc in Information & Technology Management, CUHK *(Expected Q1 2027 — Data Science, AI, System Design)*; MPhil & BA, Lingnan University
- **Certifications:** Solace Certified Event-Driven Architecture Practitioner · PMP · PSPO I · PSM I

| Organization | Role | Headline Outcome |
|---|---|---|
| **Airport Authority Hong Kong** *(2025 – Present)* | Assistant Manager, IT | Automated monthly health reporting across **63 production systems** via an LLM monitoring agent (**~4h → 20m** prep/system); led a 10-week agentic AI PoC cutting manual query time by **~80%** in testing |
| **Independent Consultant** *(2024 – 2025)* | Technical Consulting & AI Automation | Delivered workflow design, Python/n8n/LLM automation prototypes, and handover for SMEs & startups |
| **Apple** *(2022 – 2024)* | Engineering Project Manager | Delivered **docserverless** (moving numerical computation to edge devices) & iWork serverless migration; unblocked CoreML / UI / QA API dependencies for WWDC releases |
| **Accenture** *(2021 – 2022)* | Business & Integration Architecture Specialist | Defined Swagger API contracts reducing integration rework by **~20%**; shifted two mobile squads toward value-driven architecture |
| **The Hong Kong Jockey Club** *(2019 – 2021)* | IT Solutions Analyst (Horse Racing) | Migrated core real-time odds & betting flows from REST to **Solace Event Mesh** (Pub/Sub) with zero-downtime compliance |
| **Cathay Pacific Airways** *(2012 – 2018)* | Product Owner / Assistant Digital Manager | Owned Cathay Pacific Mobile App across 6 years (**~10k → ~120k MAU, 12×**) and revamped NotiFLY notifications |

### Shipped Live Products

| Product | Stack | Live Link | Source / Details |
|---|---|---|---|
| **LungLens** | Next.js (Vercel BFF) · FastAPI · Hugging Face Inference API | [lunglenshk.vercel.app](https://lunglenshk.vercel.app) | [Frontend](https://github.com/Charleschtsoi/LungLens) · [Backend](https://github.com/Charleschtsoi/lunglens-backend) · [Architecture](https://charleschtsoi.vercel.app/showcase#lunglens) |
| **HK Tax Deduction Log (扣稅簿)** | React Native · Expo (iOS) | [HK Apple App Store](https://apps.apple.com/hk/app/%E6%89%A3%E7%A8%85%E7%B0%BF/id6784724157?uo=4) | [Showcase](https://charleschtsoi.vercel.app/showcase#product-tax-deduction-log) |
| **Art Globe** | Interactive Web Visualization · Vercel | [art-globe.vercel.app](https://art-globe.vercel.app/) | [Repository](https://github.com/Charleschtsoi/Art_Globe) · [Showcase](https://charleschtsoi.vercel.app/showcase#art-globe) |
| **Career Portfolio (this repo)** | Next.js 16 · React 19 · Tailwind v4 · Motion | [charleschtsoi.vercel.app](https://charleschtsoi.vercel.app) | [Repository](https://github.com/Charleschtsoi/resume) |

---

## Site Architecture & Engineering Standards

This repository itself serves as a sample of production web engineering:

- **Next.js 16 App Router + React 19** — Server Components by default, isolated Client Components only for motion, recruiter AI interactions, clipboard/print actions, and Presenter Mode state.
- **Automated Recruiter AI & JD Fit Assistant (`/` + `/api/recruiter-chat`)** — Lets recruiters paste a Job Description or ask follow-up questions grounded live in **Resume content**, **GitHub public repositories**, and **Medium essays**. Runs immediately via a built-in grounded retrieval engine and upgrades automatically when `OPENAI_API_KEY` or `GEMINI_API_KEY` is added in Vercel.
- **Typed Single Source of Truth** — All resume data, case studies, and deployment specs live in [`src/content/`](src/content/) so updates propagate consistently across pages, the AI knowledge context, JSON-LD, and Open Graph cards.
- **Presenter Mode (URL + Keyboard Synced)** — Navigating to `/story?present=1` enables a screen-share-friendly layout with bottom chapter pills, `←` / `→` slide jumps, `Esc` to exit, and presenter-only talk tracks on `/work` and `/showcase` (never leaked to standard recruiter views).
- **SEO, Social Previews & Print Readiness** — Dynamic 1200×630 Open Graph card via `next/og` ([`src/app/opengraph-image.tsx`](src/app/opengraph-image.tsx)), `Person` JSON-LD schema, [`sitemap.ts`](src/app/sitemap.ts), [`robots.ts`](src/app/robots.ts), custom [`not-found.tsx`](src/app/not-found.tsx), security headers in [`next.config.ts`](next.config.ts), and dedicated `@media print` styling.
- **Resilient Integrations** — `/api/medium` merges live Medium articles with a versioned local archive under 1-hour SWR caching; `/contact` supports server-side Resend delivery when `RESEND_API_KEY` is configured and automatically degrades to a validated `mailto:` draft composer + one-click copy when unconfigured.

### Routes

| Route | Live URL | Purpose |
|---|---|---|
| `/` | [charleschtsoi.vercel.app](https://charleschtsoi.vercel.app) | Scannable, print-ready one-page CV with impact metrics & shipped proof |
| `/story` | [/story](https://charleschtsoi.vercel.app/story) | Scrollable career narrative + Presenter Mode (`/story?present=1`) |
| `/work` | [/work](https://charleschtsoi.vercel.app/work) | Problem → Built → Outcome case studies across AI, Product, and Architecture |
| `/showcase` | [/showcase](https://charleschtsoi.vercel.app/showcase) | Production deployments with screenshots, architecture diagrams, and API endpoints |
| `/experience` | [/experience](https://charleschtsoi.vercel.app/experience) | Detailed role-by-role career timeline |
| `/skills` | [/skills](https://charleschtsoi.vercel.app/skills) | Interactive technical inventory, strengths, education, and certifications |
| `/blog` | [/blog](https://charleschtsoi.vercel.app/blog) | Medium technical essays on GenAI agents, EDA, and transformers |
| `/contact` | [/contact](https://charleschtsoi.vercel.app/contact) | Direct email, message composer, social profiles, and PDF download |

---

## Interview Walkthrough Playbook (Screen-Share Guide)

Use the live Vercel deployment directly during video interviews (no local server required).

### Pre-Interview Checklist

- [ ] Open **[charleschtsoi.vercel.app/story?present=1](https://charleschtsoi.vercel.app/story?present=1)** in a clean browser profile (bookmarks bar hidden, notifications Do Not Disturb).
- [ ] Keep browser zoom at **100%** (1080p screen-share friendly) and test **← / →** chapter jumps and **Esc** once.
- [ ] Open 3 supporting tabs in advance:
  1. **[`/work`](https://charleschtsoi.vercel.app/work)** — case study deep dives (with presenter notes active while `?present=1` session is on)
  2. **[`/showcase`](https://charleschtsoi.vercel.app/showcase)** — live screenshots & architecture for LungLens, HK Tax Deduction Log, and Art Globe
  3. **[`/experience`](https://charleschtsoi.vercel.app/experience)** — detailed bullets for follow-up Q&A
- [ ] Have **[`lunglenshk.vercel.app`](https://lunglenshk.vercel.app)** pre-warmed if planning a live AI demo.

### Time-Boxed Scripts

**Option A — 5-Minute Executive Pitch (Screening / Hiring Manager Call)**
1. **Thread (30s):** Product delivery (Cathay) → Regulated architecture (HKJC/Accenture) → Edge & release rigor (Apple) → Enterprise AI agents & hands-on builds (AAHK + solo products).
2. **AAHK AI Impact (2m):** 63-system LLM monitoring agent (`~4h → 20m`/system) + 10-week agentic AI PoC (`~80%` faster query time) — emphasize requirements, security governance, and vendor evaluation.
3. **Hands-On Proof (1.5m):** Switch to `/showcase` — walk through **LungLens** (Vercel BFF + Hugging Face FastAPI async jobs) and **HK Tax Deduction Log** (live on HK App Store).
4. **Close (1m):** Tie back to the role's problem space and open for Q&A.

**Option B — 10–12 Minute Full Walkthrough (Panel / Final Round)**
1. **Hero / Thread (1m)** → frame the consistent bridge between business stakeholders and engineering.
2. **Cathay Pacific (2m)** → 6-year lifecycle ownership, `12×` MAU growth, legacy PSS integration, NotiFLY revamp.
3. **HKJC & Accenture (2m)** → Solace Event Mesh migration in regulated high-concurrency betting; Swagger API contracts (`-20%` rework).
4. **Apple + Consulting Bridge (2m)** → `docserverless` edge compute, WWDC cross-team dependency unblocking, plus 6-month SME AI automation consulting.
5. **AAHK + Live Builds (3m)** → Enterprise LLM agents in production, then jump to `/showcase` for LungLens architecture.
6. **CUHK MSc & Role Fit (1m)** → Continuous technical depth (Data Science / AI / System Design) + close.

### Mock Interview Stress-Testing (`grill-me` skill)

This repo includes a local interview-prep skill at [`.cursor/skills/grill-me/`](.cursor/skills/grill-me/) (chat-only, never rendered on the site) with resume context in [`reference.md`](.cursor/skills/grill-me/reference.md).

Example prompts to rehearse before interviews:
- *"Grill me on my AI Product Owner pitch — press hard on PoC-to-production scope and governance."*
- *"Grill me on my career transition from Apple to independent consulting to AAHK in under 2 minutes."*
- *"Grill me on why event-driven architecture matters for enterprise GenAI workloads."*

---

## Local Development & Content Maintenance

### Quick Start

```bash
git clone https://github.com/Charleschtsoi/resume.git
cd resume
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npm run lint          # ESLint (Next.js core-web-vitals + TypeScript)
npx tsc --noEmit      # Strict TypeScript check
npm run build         # Production build (verifies static pages, OG image, sitemap)
```

### Content Editing Map

| File | What It Controls |
|---|---|
| [`src/content/resume.ts`](src/content/resume.ts) | Profile, impact strip metrics, career narrative chapters, experience, education, certifications, navigation |
| [`src/content/homepage.ts`](src/content/homepage.ts) | Featured shipped links on `/`, value pillars, strengths tabs |
| [`src/content/github-work.ts`](src/content/github-work.ts) | `/work` project cards, outcomes, and presenter-only talk tracks |
| [`src/content/production-showcase.ts`](src/content/production-showcase.ts) | `/showcase` live URLs, screenshots, clone guides, architecture flows, API endpoints |
| [`src/content/medium-archive.ts`](src/content/medium-archive.ts) | Archived Medium articles merged with live RSS feed |
| [`public/resume.pdf`](public/resume.pdf) | Downloadable PDF resume (replace file to update) |

### Deployment (Vercel)

Pushes to `main` automatically deploy to **[charleschtsoi.vercel.app](https://charleschtsoi.vercel.app)**.

Optional environment variables (see [`.env.example`](.env.example)):

| Variable | Required | Behavior |
|---|---|---|
| `OPENAI_API_KEY` | Optional | Upgrades `/api/recruiter-chat` to OpenAI (default `gpt-4o-mini`, override via `OPENAI_MODEL`). When unset, falls back to Gemini or the built-in grounded retrieval engine. |
| `GEMINI_API_KEY` | Optional | Upgrades `/api/recruiter-chat` to Google Gemini (default `gemini-2.5-flash`, override via `GEMINI_MODEL`). |
| `GITHUB_TOKEN` | Optional | Increases GitHub API rate limits when syncing public repositories into the recruiter knowledge snapshot. |
| `RESEND_API_KEY` | Optional | Enables direct server-side email submission on `/contact` via Resend. When omitted, `/contact` cleanly falls back to a pre-filled `mailto:` composer + copy email button. |
| `RESEND_FROM_EMAIL` | Optional | Custom verified sender address for Resend (defaults to `Portfolio Contact <onboarding@resend.dev>`). |

---

## License

Personal career portfolio repository. Source code is public on GitHub for deployment and technical review during interviews.
