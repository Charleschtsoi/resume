import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  certifications,
  education,
  experience,
  impactHighlights,
  profile,
  skillCategories,
} from "@/content/resume";
import { getCompanyIcon } from "@/components/characters/company-icon-map";
import { HomeActions } from "@/components/sections/HomeActions";
import { RecruiterAssistant } from "@/components/sections/RecruiterAssistant";

const HERO_EMPLOYERS = [
  { name: "Apple", label: "Apple", src: "/companies/apple.png", width: 20, height: 20 },
  { name: "Airport Authority Hong Kong", label: "AAHK", src: "/companies/aahk.png", width: 48, height: 20 },
  { name: "The Hong Kong Jockey Club", label: "HKJC", src: "/companies/hkjc.png", width: 20, height: 20 },
  { name: "Accenture", label: "Accenture", src: "/companies/accenture.png", width: 20, height: 20 },
  { name: "Cathay Pacific Airways", label: "Cathay", src: "/companies/cathay.png", width: 20, height: 20 },
];

const VISUAL_PRODUCTS = [
  {
    id: "lunglens",
    code: "LIVE · WEB + ML",
    title: "LungLens",
    stack: "Next.js · FastAPI · Hugging Face",
    summary:
      "Bilingual AI chest X-ray health-literacy platform with async inference polling and plain-language educational explanations.",
    image: "/showcase/lunglens.jpeg",
    alt: "LungLens chest X-ray educational analysis interface",
    href: "https://lunglenshk.vercel.app",
    showcaseHref: "/showcase#lunglens",
    external: true,
  },
  {
    id: "tax-deduction-log",
    code: "LIVE · HK APP STORE",
    title: "HK Tax Deduction Log (扣稅簿)",
    stack: "React Native · Expo · iOS",
    summary:
      "Solo-shipped iOS utility for Hong Kong taxpayers to log, categorize, and summarize deductible expenses across the tax year.",
    image: "/showcase/hk-tax-deduction-log-screenshot.png",
    alt: "HK Tax Deduction Log mobile app preview",
    href: "https://apps.apple.com/hk/app/%E6%89%A3%E7%A8%85%E7%B0%BF/id6784724157?uo=4",
    showcaseHref: "/showcase#product-tax-deduction-log",
    external: true,
  },
  {
    id: "art-globe",
    code: "LIVE · VERCEL",
    title: "Art Globe",
    stack: "Interactive Web · Geographic UI",
    summary:
      "Interactive 3D Earth discovery experience mapping museum artworks and artists geographically for visual storytelling.",
    image: "/showcase/art-globe-social-preview-v2.jpg",
    alt: "Art Globe interactive Earth visualization with museum markers",
    href: "https://art-globe.vercel.app/",
    showcaseHref: "/showcase#art-globe",
    external: true,
  },
];

const CERT_CODES: Record<string, string> = {
  "Solace Certified Event Driven Architecture Practitioner": "EDA",
  "Project Management Professional (PMP)": "PMP",
  "Professional Scrum Master (PSM I)": "PSM",
  "Professional Scrum Product Owner (PSPO I)": "PSPO",
};

const FLAGSHIP_COMPANIES = new Set([
  "Airport Authority Hong Kong",
  "Apple",
  "The Hong Kong Jockey Club",
  "Cathay Pacific Airways",
]);

export function HomeResume() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--apple-gray-100)] pt-24 pb-24 md:pt-24 print:min-h-0 print:bg-white print:pt-0 print:pb-0"
    >
      <article className="mx-auto max-w-[1140px] px-6 md:px-10 print:max-w-none print:px-0">
        {/* Signature HKG Architectural Telemetry Header */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
          <span>HKG · 22.31°N 113.92°E · {profile.location}</span>
          <span className="hidden sm:inline">
            2012 CX → 2019 HKJC → 2022 AAPL → 2025 AAHK
          </span>
        </div>

        {/* Above-the-Fold Asymmetric Split Hero */}
        <section className="grid gap-10 pt-8 pb-12 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pt-10 lg:pb-14 print:block print:pt-0 print:pb-4">
          <header className="lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--apple-blue)] uppercase">
              {profile.title}
            </p>

            <h1 className="mt-3 font-serif text-5xl leading-[0.98] tracking-[-0.02em] text-[var(--apple-black)] sm:text-6xl lg:text-[4.25rem]">
              {profile.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--apple-black)]/85 sm:text-[17px]">
              14 years bridging business strategy, systems architecture, and
              engineering delivery — now shipping{" "}
              <span className="font-serif text-[1.22em] italic text-[var(--apple-black)]">
                production AI agents, ML products, and mobile apps.
              </span>
            </p>

            <p className="mt-3 font-mono text-xs text-muted-foreground">
              {profile.currentOccupation} · Airport Authority Hong Kong ·{" "}
              {profile.languages.join(" / ")}
            </p>

            <p className="hidden print:mt-2 print:block print:text-xs print:text-black">
              {profile.email} · {profile.siteUrl} · {profile.links.linkedin} ·{" "}
              {profile.links.github}
            </p>

            <HomeActions email={profile.email} links={profile.links} />

            {/* Quiet Employer Emblem Strip */}
            <div className="print:hidden mt-8 border-t border-border pt-5">
              <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                14-year delivery track record
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {HERO_EMPLOYERS.map((emp) => (
                  <div
                    key={emp.name}
                    title={emp.name}
                    className="flex items-center gap-1.5 opacity-75 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0"
                  >
                    <Image
                      src={emp.src}
                      alt={emp.name}
                      width={emp.width}
                      height={emp.height}
                      className="h-4 w-auto object-contain"
                    />
                    <span className="text-xs font-medium text-muted-foreground">
                      {emp.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </header>

          {/* Right Column: Signature Obsidian Role-Fit Briefing Desk */}
          <div className="lg:col-span-6">
            <RecruiterAssistant />
          </div>
        </section>

        {/* 01 · Swiss Hairline Impact Telemetry Band (No repetitive cards) */}
        <section
          aria-label="Key career impact"
          className="border-y border-border py-8 print:py-4"
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border print:grid-cols-4 print:gap-4">
            {impactHighlights.map((item, idx) => (
              <div
                key={item.label}
                className="lg:px-6 lg:first:pl-0 lg:last:pr-0 print:px-0"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--apple-blue)] uppercase">
                    {item.label}
                  </span>
                </div>
                <p className="mt-2 font-serif text-4xl leading-none tracking-tight text-[var(--apple-black)] sm:text-[2.75rem] print:text-2xl">
                  {item.value}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 02 · Visual Shipped-in-Production Gallery */}
        <section
          className="print:hidden pt-16"
          aria-labelledby="shipped-heading"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--apple-blue)] uppercase">
                02 / Shipped in production
              </p>
              <h2
                id="shipped-heading"
                className="mt-1.5 font-serif text-3xl tracking-tight text-[var(--apple-black)] sm:text-4xl"
              >
                Live products, not slide decks.
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <Link
                href="/showcase"
                className="text-[var(--apple-blue)] hover:underline"
              >
                Architecture &amp; APIs →
              </Link>
              <Link
                href="/work"
                className="text-muted-foreground hover:text-[var(--apple-black)]"
              >
                All case studies →
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {VISUAL_PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-[var(--card)] transition hover:border-[var(--apple-black)]/40"
              >
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-[#ebe8e0]"
                >
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--apple-blue)] uppercase">
                    {product.code}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--apple-black)]">
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition hover:text-[var(--apple-blue)]"
                    >
                      {product.title}
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
                    </a>
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                    {product.stack}
                  </p>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {product.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--apple-black)] hover:text-[var(--apple-blue)]"
                    >
                      Open live →
                    </a>
                    <Link
                      href={product.showcaseHref}
                      className="text-muted-foreground hover:text-[var(--apple-black)]"
                    >
                      Specs
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Enterprise AI Dossier Strip (No public screenshot, architectural clarity) */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-border bg-[var(--card)] px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--apple-blue)] uppercase">
                ENTERPRISE PRODUCTION · AIRPORT AUTHORITY HONG KONG
              </p>
              <h3 className="mt-1 text-base font-semibold text-[var(--apple-black)]">
                AAHK LLM Monitoring Agent &amp; Capacity-Planning PoC
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                Automated monthly infrastructure health reporting across{" "}
                <strong className="font-medium text-[var(--apple-black)]">
                  63 production systems (4h → 20m/system)
                </strong>{" "}
                using Power Automate, Dynatrace API, and ServiceNow, plus a
                10-week agentic PoC cutting manual query time by{" "}
                <strong className="font-medium text-[var(--apple-black)]">
                  ~80%
                </strong>
                .
              </p>
            </div>
            <Link
              href="/work#aahk-llm-monitoring-agent"
              className="shrink-0 font-mono text-xs font-medium text-[var(--apple-blue)] hover:underline"
            >
              Case study →
            </Link>
          </div>
        </section>

        {/* 03 · Open Editorial Experience Ledger (Hairline grid, zero card box) */}
        <section
          className="pt-16 print:pt-6"
          aria-labelledby="experience-heading"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--apple-blue)] uppercase">
                03 / Experience ledger
              </p>
              <h2
                id="experience-heading"
                className="mt-1.5 font-serif text-3xl tracking-tight text-[var(--apple-black)] sm:text-4xl print:font-sans print:text-lg print:font-semibold"
              >
                Career trajectory.
              </h2>
            </div>
            <Link
              href="/experience"
              className="print:hidden text-xs font-medium text-[var(--apple-blue)] hover:underline"
            >
              Full role-by-role timeline →
            </Link>
          </div>

          <ol className="divide-y divide-border">
            {experience.map((job) => {
              const iconMeta = getCompanyIcon(job.company);
              const iconSrc = iconMeta.src ?? `/companies/${iconMeta.slug}.svg`;
              const isFlagship = FLAGSHIP_COMPANIES.has(job.company);

              return (
                <li
                  key={`${job.company}-${job.period}`}
                  className="grid gap-3 py-5 md:grid-cols-12 md:items-baseline md:gap-6 print:py-2.5"
                >
                  <div className="flex items-center gap-3 md:col-span-3">
                    <span className="print:hidden flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-white p-1">
                      <Image
                        src={iconSrc}
                        alt=""
                        width={24}
                        height={24}
                        className="h-5 w-5 object-contain"
                      />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {job.period}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3
                      className={`tracking-tight text-[var(--apple-black)] ${
                        isFlagship
                          ? "text-base font-semibold"
                          : "text-[15px] font-medium"
                      }`}
                    >
                      {job.company}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {job.role}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--apple-black)]/85 md:col-span-5 print:text-xs">
                    {job.scan}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 04 · Credentials, Education & Structured Technical Stack */}
        <section
          className="pt-16 print:pt-6"
          aria-labelledby="skills-heading"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--apple-blue)] uppercase">
                04 / Credentials &amp; stack
              </p>
              <h2
                id="skills-heading"
                className="mt-1.5 font-serif text-3xl tracking-tight text-[var(--apple-black)] sm:text-4xl print:font-sans print:text-lg print:font-semibold"
              >
                Education, certifications &amp; capabilities.
              </h2>
            </div>
            <Link
              href="/skills"
              className="print:hidden text-xs font-medium text-[var(--apple-blue)] hover:underline"
            >
              Interactive inventory →
            </Link>
          </div>

          <div className="grid gap-10 pt-8 lg:grid-cols-12 lg:gap-12 print:pt-4">
            {/* Left 5 cols: Education & Certifications */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
                  Education
                </p>
                <div className="mt-3 divide-y divide-border border-t border-border">
                  {education.map((edu) => (
                    <div key={edu.school} className="py-3.5">
                      <p className="text-sm font-semibold text-[var(--apple-black)]">
                        {edu.degree}
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {edu.school}
                        {edu.period ? ` · ${edu.period}` : ""}
                      </p>
                      {edu.focus && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {edu.focus}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
                  Certifications
                </p>
                <ul className="mt-3 divide-y divide-border border-t border-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-baseline gap-3 py-2.5 text-sm text-[var(--apple-black)]/90"
                    >
                      <span className="w-10 shrink-0 font-mono text-[10px] font-semibold tracking-wider text-[var(--apple-blue)]">
                        {CERT_CODES[cert] ?? "CERT"}
                      </span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 7 cols: Structured 2x2 Technical Stack Grid */}
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
                Technical &amp; delivery domains
              </p>
              <div className="mt-3 grid gap-6 border-t border-border pt-5 sm:grid-cols-2">
                {skillCategories.map((cat) => (
                  <div key={cat.title}>
                    <h3 className="text-sm font-semibold text-[var(--apple-black)]">
                      {cat.title}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5">
                      {cat.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-2 text-sm text-muted-foreground"
                        >
                          <span
                            className="font-mono text-[10px] text-[var(--apple-blue)]"
                            aria-hidden
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
