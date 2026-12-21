import {
  certifications,
  coreStrengths,
  education,
  experience,
  homeSkills,
  impactHighlights,
  narrativeChapters,
  profile,
  skillCategories,
} from "@/content/resume";
import { featuredProjects, optionalProjects, type WorkProject } from "@/content/github-work";
import { productionProjects } from "@/content/production-showcase";
import { getMediumPosts, stripHtml } from "@/lib/medium";

const GITHUB_USERNAME = "Charleschtsoi";
const CACHE_TTL_MS = 10 * 60 * 1000;

export type KnowledgeGitHubRepo = {
  name: string;
  url: string;
  description: string;
  language: string | null;
  topics: string[];
  stars: number;
  homepage: string | null;
  updatedAt: string;
  source: "live" | "curated";
  isCurated?: boolean;
};

export type KnowledgeMediumArticle = {
  title: string;
  url: string;
  summary: string;
  categories: string[];
  pubDate: string;
};

export type KnowledgeMeta = {
  experienceCount: number;
  githubRepoCount: number;
  mediumArticleCount: number;
  liveProjectsCount: number;
  githubLive: boolean;
  mediumLive: boolean;
  updatedAt: string;
};

export type KnowledgeSnapshot = {
  githubRepos: KnowledgeGitHubRepo[];
  mediumArticles: KnowledgeMediumArticle[];
  workProjects: WorkProject[];
  meta: KnowledgeMeta;
};

type RawGitHubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  homepage: string | null;
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

let cachedSnapshot: { expiresAt: number; data: KnowledgeSnapshot } | null = null;

function buildCuratedRepos(): KnowledgeGitHubRepo[] {
  const seen = new Set<string>();
  const repos: KnowledgeGitHubRepo[] = [];

  for (const project of [...featuredProjects, ...optionalProjects]) {
    if (!project.repoUrl) continue;
    const key = project.repoUrl.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    repos.push({
      name: project.name,
      url: project.repoUrl,
      description: `${project.headline}. ${project.built}`,
      language: project.language ?? null,
      topics: project.tags,
      stars: project.stars ?? 0,
      homepage: project.liveUrl ?? null,
      updatedAt: "",
      source: "curated",
      isCurated: true,
    });

    if (project.secondaryRepoUrl) {
      const secKey = project.secondaryRepoUrl.toLowerCase();
      if (!seen.has(secKey)) {
        seen.add(secKey);
        repos.push({
          name: `${project.name} (Backend)`,
          url: project.secondaryRepoUrl,
          description: `Production FastAPI ML inference backend for ${project.name} deployed on Hugging Face Spaces.`,
          language: "Python",
          topics: project.tags,
          stars: 0,
          homepage: "https://charleschtsoi-lunglens-backend.hf.space",
          updatedAt: "",
          source: "curated",
          isCurated: true,
        });
      }
    }
  }

  for (const prod of productionProjects) {
    for (const comp of prod.components) {
      if (!comp.repo) continue;
      const key = comp.repo.url.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      repos.push({
        name: prod.name,
        url: comp.repo.url,
        description: prod.oneLiner,
        language: "TypeScript",
        topics: [prod.status],
        stars: 0,
        homepage: comp.liveLinks?.[0]?.url ?? null,
        updatedAt: "",
        source: "curated",
        isCurated: true,
      });
    }
  }

  return repos;
}

async function fetchLiveGitHubRepos(): Promise<KnowledgeGitHubRepo[] | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "charleschtsoi-resume-site",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4500),
      }
    );

    if (!response.ok) return null;
    const raw = (await response.json()) as RawGitHubRepo[];
    if (!Array.isArray(raw)) return null;

    return raw
      .filter((r) => !r.fork && !r.archived)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description?.trim() || "",
        language: r.language,
        topics: Array.isArray(r.topics) ? r.topics : [],
        stars: r.stargazers_count ?? 0,
        homepage: r.homepage?.trim() || null,
        updatedAt: r.updated_at ?? "",
        source: "live" as const,
        isCurated: false,
      }));
  } catch {
    return null;
  }
}

function mergeRepos(
  liveRepos: KnowledgeGitHubRepo[] | null,
  curatedRepos: KnowledgeGitHubRepo[]
): KnowledgeGitHubRepo[] {
  if (!liveRepos || liveRepos.length === 0) return curatedRepos;

  const curatedByUrl = new Map<string, KnowledgeGitHubRepo>();
  for (const c of curatedRepos) {
    curatedByUrl.set(c.url.toLowerCase().replace(/\/+$/, ""), c);
  }

  const merged: KnowledgeGitHubRepo[] = [];
  const seen = new Set<string>();

  for (const live of liveRepos) {
    const key = live.url.toLowerCase().replace(/\/+$/, "");
    seen.add(key);
    const curated = curatedByUrl.get(key);
    merged.push({
      ...live,
      name: curated ? curated.name : live.name,
      description: curated ? curated.description : live.description,
      language: live.language || curated?.language || null,
      topics: Array.from(
        new Set([...(live.topics ?? []), ...(curated?.topics ?? [])])
      ),
      homepage: curated?.homepage || live.homepage || null,
      isCurated: Boolean(curated),
    });
  }

  for (const curated of curatedRepos) {
    const key = curated.url.toLowerCase().replace(/\/+$/, "");
    if (!seen.has(key)) merged.push(curated);
  }

  // Rank curated flagship repos first, then well-described repos with stars, then others
  return merged.sort((a, b) => {
    const aTier = a.isCurated ? 3 : a.description ? 2 : 1;
    const bTier = b.isCurated ? 3 : b.description ? 2 : 1;
    if (bTier !== aTier) return bTier - aTier;
    return (b.stars ?? 0) - (a.stars ?? 0);
  });
}

export async function getKnowledgeSnapshot(): Promise<KnowledgeSnapshot> {
  if (cachedSnapshot && Date.now() < cachedSnapshot.expiresAt) {
    return cachedSnapshot.data;
  }

  const curatedRepos = buildCuratedRepos();
  const [liveRepos, mediumResult] = await Promise.all([
    fetchLiveGitHubRepos(),
    getMediumPosts(),
  ]);

  const githubRepos = mergeRepos(liveRepos, curatedRepos);
  const mediumArticles: KnowledgeMediumArticle[] = mediumResult.posts.map(
    (post) => ({
      title: post.title,
      url: post.link,
      summary: stripHtml(post.description).slice(0, 260),
      categories: post.categories,
      pubDate: post.pubDate,
    })
  );

  const workProjects = [...featuredProjects, ...optionalProjects];
  const liveProjectsCount = productionProjects.filter(
    (p) => p.status === "live"
  ).length;

  const snapshot: KnowledgeSnapshot = {
    githubRepos,
    mediumArticles,
    workProjects,
    meta: {
      experienceCount: experience.length,
      githubRepoCount: githubRepos.length,
      mediumArticleCount: mediumArticles.length,
      liveProjectsCount,
      githubLive: Boolean(liveRepos && liveRepos.length > 0),
      mediumLive: mediumResult.source !== "archive",
      updatedAt: new Date().toISOString(),
    },
  };

  cachedSnapshot = {
    expiresAt: Date.now() + CACHE_TTL_MS,
    data: snapshot,
  };

  return snapshot;
}

/**
 * Formats the combined Resume + GitHub + Medium knowledge into a compact,
 * grounded context string for LLM system prompts.
 */
export function formatKnowledgeContext(snapshot: KnowledgeSnapshot): string {
  const lines: string[] = [];

  lines.push("# CANDIDATE PROFILE");
  lines.push(`Name: ${profile.name}`);
  lines.push(`Headline: ${profile.title}`);
  lines.push(`Tagline: ${profile.tagline}`);
  lines.push(`Current Role: ${profile.currentOccupation} at Airport Authority Hong Kong`);
  lines.push(`Experience: ${profile.yearsExperience} years (${profile.careerSpan})`);
  lines.push(`Location: ${profile.location}`);
  lines.push(`Languages: ${profile.languages.join(", ")}`);
  lines.push(`Email: ${profile.email}`);
  lines.push(`Site: ${profile.siteUrl}`);
  lines.push(`LinkedIn: ${profile.links.linkedin}`);
  lines.push(`GitHub: ${profile.links.github}`);
  lines.push(`Medium: ${profile.links.medium}`);
  lines.push(`Availability: ${profile.ctaTagline} ${profile.availabilityLine}`);

  lines.push("\n## KEY IMPACT HIGHLIGHTS");
  for (const h of impactHighlights) {
    lines.push(`- ${h.value} — ${h.label}: ${h.detail}`);
  }

  lines.push("\n## CORE STRENGTHS");
  for (const b of coreStrengths.bullets) {
    lines.push(`- ${b}`);
  }

  lines.push("\n## WORK EXPERIENCE");
  for (const job of experience) {
    lines.push(`### ${job.company} — ${job.role} (${job.period}, ${job.location})`);
    lines.push(`Summary: ${job.scan}`);
    for (const b of job.bullets) {
      lines.push(`- ${b}`);
    }
  }

  lines.push("\n## CAREER NARRATIVE CONTEXT");
  for (const ch of narrativeChapters) {
    lines.push(`- ${ch.label} (${ch.period ?? "Thread"}): ${ch.headline} — ${ch.paragraphs.join(" ")}`);
  }

  lines.push("\n## EDUCATION & CERTIFICATIONS");
  for (const edu of education) {
    lines.push(
      `- ${edu.degree}, ${edu.school}${edu.period ? ` (${edu.period})` : ""}${
        edu.focus ? ` — Focus: ${edu.focus}` : ""
      }`
    );
  }
  lines.push(`Certifications: ${certifications.join("; ")}`);

  lines.push("\n## SKILLS");
  for (const cat of skillCategories) {
    lines.push(`- ${cat.title}: ${cat.items.join(", ")}`);
  }
  lines.push(`- Core Summary: ${homeSkills.join(", ")}`);

  lines.push("\n## SELECTED WORK & PRODUCTION DEPLOYMENTS");
  for (const p of snapshot.workProjects) {
    lines.push(
      `- ${p.name} [${p.achievement ?? p.status ?? "Project"}] (${p.pillar}): ${p.headline}. Role: ${p.role}. Stack: ${p.stack ?? p.language ?? "N/A"}. Built: ${p.built}${
        p.outcome ? ` Outcome: ${p.outcome}.` : ""
      }${p.liveUrl ? ` Live: ${p.liveUrl}` : ""}${p.repoUrl ? ` Repo: ${p.repoUrl}` : ""}`
    );
  }

  lines.push("\n## LIVE GITHUB REPOSITORIES");
  for (const repo of snapshot.githubRepos.slice(0, 25)) {
    lines.push(
      `- ${repo.name} (${repo.language ?? "Mixed"}${repo.stars > 0 ? `, ★${repo.stars}` : ""}): ${repo.description}${
        repo.topics.length > 0 ? ` [Topics: ${repo.topics.slice(0, 5).join(", ")}]` : ""
      } | URL: ${repo.url}${repo.homepage ? ` | Live: ${repo.homepage}` : ""}`
    );
  }

  lines.push("\n## MEDIUM ARTICLES & TECHNICAL WRITING");
  for (const article of snapshot.mediumArticles.slice(0, 20)) {
    lines.push(
      `- "${article.title}" (${article.pubDate ? article.pubDate.slice(0, 10) : "Published"}): ${article.summary}${
        article.categories.length > 0 ? ` [Tags: ${article.categories.slice(0, 4).join(", ")}]` : ""
      } | URL: ${article.url}`
    );
  }

  return lines.join("\n");
}
