import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  education,
  experience,
  certifications,
  homeSkills,
  impactHighlights,
  profile,
} from "@/content/resume";
import { featuredLinks } from "@/content/homepage";
import { HomeActions } from "@/components/sections/HomeActions";
import { RecruiterAssistant } from "@/components/sections/RecruiterAssistant";

export function HomeResume() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--apple-gray-100)] pt-28 pb-20 md:pt-24 print:min-h-0 print:bg-white print:pt-0 print:pb-0"
    >
      <article className="mx-auto max-w-[820px] px-6 md:px-8 print:max-w-none print:px-0">
        <header className="rounded-2xl border border-border/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--apple-black)] md:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 text-base font-medium text-muted-foreground">
                {profile.title}
              </p>
            </div>
            <p className="text-xs font-medium text-muted-foreground">
              {profile.location} · {profile.languages.join(" / ")}
            </p>
          </div>

          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--apple-black)]">
            {profile.tagline}
          </p>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <a
              href={`mailto:${profile.email}`}
              className="text-[var(--apple-blue)] hover:underline"
            >
              {profile.email}
            </a>
            <span aria-hidden>·</span>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--apple-blue)] hover:underline"
            >
              LinkedIn
            </a>
            <span aria-hidden>·</span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--apple-blue)] hover:underline"
            >
              GitHub
            </a>
            <span aria-hidden>·</span>
            <a
              href={profile.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--apple-blue)] hover:underline"
            >
              Medium
            </a>
          </p>

          <HomeActions email={profile.email} />
        </header>

        <section
          className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 print:mt-4 print:grid-cols-4"
          aria-label="Key career impact"
        >
          {impactHighlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border/80 bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] print:rounded-none print:border-border print:shadow-none"
            >
              <p className="text-xl font-semibold tracking-tight text-[var(--apple-black)]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--apple-blue)]">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </section>

        <RecruiterAssistant />

        <section className="mt-10 print:mt-6" aria-labelledby="experience-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="experience-heading"
              className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase"
            >
              Experience
            </h2>
            <Link
              href="/experience"
              className="print:hidden text-sm text-[var(--apple-blue)] hover:underline"
            >
              Full timeline →
            </Link>
          </div>

          <ol className="mt-3 divide-y divide-border rounded-2xl border border-border/80 bg-white px-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] print:rounded-none print:border-0 print:px-0 print:shadow-none">
            {experience.map((job) => (
              <li
                key={`${job.company}-${job.period}`}
                className="py-4 first:pt-5 last:pb-5 print:py-2.5"
              >
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-semibold text-[var(--apple-black)]">
                    {job.company}
                  </h3>
                  <p className="shrink-0 text-xs font-medium text-muted-foreground sm:text-sm">
                    {job.period}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">{job.role}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--apple-black)]/90 print:text-sm">
                  {job.scan}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="mt-10 print:hidden"
          aria-labelledby="shipped-heading"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="shipped-heading"
              className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase"
            >
              Selected shipped work
            </h2>
            <Link
              href="/work"
              className="text-sm text-[var(--apple-blue)] hover:underline"
            >
              All projects →
            </Link>
          </div>

          <div className="mt-3 grid gap-4 md:grid-cols-3">
            {featuredLinks.map((item) => {
              const cardContent = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium tracking-wide text-[var(--apple-blue)] uppercase">
                      {item.tag}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-2 flex items-center gap-1 text-base font-semibold text-[var(--apple-black)] group-hover:text-[var(--apple-blue)]">
                    {item.title}
                    {item.external && (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    )}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.headline}
                  </p>
                </>
              );

              if (item.external) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-2xl border border-border/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:-translate-y-0.5 hover:border-[var(--apple-blue)]/50"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex flex-col rounded-2xl border border-border/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:-translate-y-0.5 hover:border-[var(--apple-blue)]/50"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </section>

        <section
          className="mt-10 print:mt-6"
          aria-labelledby="skills-heading"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="skills-heading"
              className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase"
            >
              Education, certifications &amp; skills
            </h2>
            <Link
              href="/skills"
              className="print:hidden text-sm text-[var(--apple-blue)] hover:underline"
            >
              Full inventory →
            </Link>
          </div>

          <div className="mt-3 space-y-5 rounded-2xl border border-border/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <div className="space-y-2">
              {education.map((edu) => (
                <p key={edu.school} className="text-[15px] leading-relaxed print:text-sm">
                  <span className="font-medium text-[var(--apple-black)]">
                    {edu.degree}
                  </span>
                  {", "}
                  {edu.school}
                  {edu.period ? (
                    <span className="text-muted-foreground"> ({edu.period})</span>
                  ) : null}
                </p>
              ))}
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Certifications
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="rounded-full border border-border bg-[var(--apple-gray-100)] px-3 py-1 text-xs font-medium text-[var(--apple-black)]/85 print:bg-white"
                  >
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Core competencies
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--apple-black)]/90">
                {homeSkills.join(" · ")}
              </p>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
