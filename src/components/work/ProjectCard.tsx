import Link from "next/link";
import type { WorkProject } from "@/content/github-work";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { PresenterNote } from "@/components/layout/PresenterNote";

type ProjectCardProps = {
  project: WorkProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isComingSoon = project.status === "coming-soon";

  return (
    <article
      id={project.id}
      className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight text-[var(--apple-black)]">
          {project.name}
        </h3>
        <div className="flex items-center gap-2">
          {project.achievement && (
            <StatusLabel>
              {project.achievement === "Shipped"
                ? project.status === "live"
                  ? "Live"
                  : "In production"
                : project.achievement}
            </StatusLabel>
          )}
          {project.stars !== undefined && project.stars > 0 && (
            <span className="text-xs text-muted-foreground">★ {project.stars}</span>
          )}
        </div>
      </div>

      <p className="mt-2 text-base font-medium text-[var(--apple-black)]/90">
        {project.headline}
      </p>

      <dl className="mt-4 flex-1 space-y-3 text-sm leading-relaxed">
        <div>
          <dt className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase">
            Role
          </dt>
          <dd className="mt-1 text-muted-foreground">{project.role}</dd>
        </div>
        {project.stack && (
          <div>
            <dt className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase">
              Stack
            </dt>
            <dd className="mt-1 text-muted-foreground">{project.stack}</dd>
          </div>
        )}
        {project.problem && (
          <div>
            <dt className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase">
              Problem
            </dt>
            <dd className="mt-1 text-muted-foreground">{project.problem}</dd>
          </div>
        )}
        <div>
          <dt className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase">
            What was built
          </dt>
          <dd className="mt-1 text-muted-foreground">{project.built}</dd>
        </div>
        {project.outcome && (
          <div>
            <dt className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase">
              Outcome
            </dt>
            <dd className="mt-1 font-medium text-[var(--apple-black)]">
              {project.outcome}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-[var(--apple-gray-100)] px-2.5 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
        {project.language && (
          <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
            {project.language}
          </span>
        )}
      </div>

      <PresenterNote text={project.talkTrack} className="mt-5" />

      {(project.liveUrl || project.productionSlug || project.repoUrl) && (
        <div className="mt-5 flex flex-wrap gap-4 border-t border-border pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--apple-blue)] hover:underline"
            >
              View live →
            </a>
          )}
          {project.productionSlug && (
            <Link
              href={`/showcase#${project.productionSlug}`}
              className="text-sm font-medium text-[var(--apple-blue)] hover:underline"
            >
              {isComingSoon ? "View details →" : "Architecture notes →"}
            </Link>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--apple-blue)] hover:underline"
            >
              GitHub →
            </a>
          )}
          {project.secondaryRepoUrl && (
            <a
              href={project.secondaryRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-[var(--apple-blue)] hover:underline"
            >
              Backend repo →
            </a>
          )}
        </div>
      )}
    </article>
  );
}
