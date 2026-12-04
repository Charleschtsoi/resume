import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/resume";
import {
  featuredProjects,
  githubProfileUrl,
  githubWorkIntro,
  optionalProjects,
  type WorkPillar,
} from "@/content/github-work";
import { WorkPillarSection } from "@/components/work/WorkPillarSection";
import { ProjectCard } from "@/components/work/ProjectCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { ValuePillars } from "@/components/sections/ValuePillars";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: `Work — ${profile.name}`,
  description:
    "Selected work in AI, machine learning, product, and systems architecture — outcomes, not scores.",
};

const pillarOrder: WorkPillar[] = ["ai", "product", "architecture"];

export default function WorkPage() {
  const byPillar = (pillar: WorkPillar) =>
    featuredProjects.filter((p) => p.pillar === pillar);

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--apple-gray-100)] pt-28 pb-16 md:pt-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <PageHeader
          label="Selected Work"
          title={githubWorkIntro.title}
          subtitle={githubWorkIntro.subtitle}
        />

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {githubWorkIntro.framingParagraph}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            className="bg-[var(--apple-blue)] text-white hover:bg-[var(--apple-blue-hover)]"
          >
            <Link href="/showcase">See live deployments →</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/story">Career narrative</Link>
          </Button>
        </div>

        <div className="mt-12">
          <ValuePillars />
        </div>

        {pillarOrder.map((pillar) => (
          <WorkPillarSection
            key={pillar}
            pillar={pillar}
            projects={byPillar(pillar)}
          />
        ))}

        <section className="mt-16" aria-labelledby="optional-projects">
          <h2 id="optional-projects" className="section-label">
            Additional builds &amp; experiments
          </h2>
          <p className="mt-2 text-lg font-semibold text-[var(--apple-black)]">
            Interactive tools, mobile builds, and AI evaluations
          </p>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {optionalProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-border pt-10 sm:flex-row sm:flex-wrap">
          <Button
            asChild
            size="lg"
            className="bg-[var(--apple-blue)] text-white hover:bg-[var(--apple-blue-hover)]"
          >
            <Link
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View repositories on GitHub
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/showcase">Production showcase →</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/experience">Full experience →</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
