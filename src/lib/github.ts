import { FEATURED_PROJECTS, PROJECT_ORDER } from "@/data/projects";
import { GitHubRepo, PortfolioProject, ProjectCategory } from "@/types";

const GITHUB_USERNAME = "Kruparth08";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

function normalizeRepoKey(name: string): string {
  return name.toLowerCase().replace(/[\s_]+/g, "-");
}

function inferCategory(repo: GitHubRepo): Exclude<ProjectCategory, "All"> {
  const lang = (repo.language || "").toLowerCase();
  const text = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();

  if (
    text.includes("fullstack") ||
    text.includes("full-stack") ||
    text.includes("mern") ||
    (text.includes("react") && (text.includes("node") || text.includes("express") || text.includes("mongodb")))
  ) {
    return "Full Stack";
  }

  if (lang === "python" || text.includes("fastapi") || text.includes("django") || text.includes("flask")) {
    return "Python / Backend";
  }

  if (
    lang === "javascript" ||
    lang === "typescript" ||
    lang === "html" ||
    lang === "css" ||
    text.includes("react") ||
    text.includes("next") ||
    text.includes("tailwind")
  ) {
    return "Frontend";
  }

  return "Other";
}

function formatUpdatedDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function mapReposToProjects(repos: GitHubRepo[]): PortfolioProject[] {
  const mapped = repos.map((repo) => {
    const key = normalizeRepoKey(repo.name);
    const featuredMeta = FEATURED_PROJECTS[key];

    const languages = featuredMeta?.languages
      ? featuredMeta.languages
      : repo.language
      ? [repo.language]
      : ["Code"];

    const verifiedLiveUrl =
      featuredMeta?.liveUrl ||
      (repo.homepage && repo.homepage.startsWith("http") ? repo.homepage : undefined);

    const customIndex = PROJECT_ORDER.findIndex(
      (orderedName) => normalizeRepoKey(orderedName) === key
    );

    return {
      id: repo.id,
      name: repo.name,
      displayName: featuredMeta?.displayName || repo.name.replace(/[-_]+/g, " "),
      description:
        featuredMeta?.description ||
        repo.description ||
        "Public GitHub repository. View source code on GitHub for implementation details.",
      languages,
      category: featuredMeta?.category || inferCategory(repo),
      stars: repo.stargazers_count,
      updatedAt: formatUpdatedDate(repo.updated_at),
      githubUrl: repo.html_url,
      liveUrl: verifiedLiveUrl,
      featured: Boolean(featuredMeta),
      isFork: repo.fork,
      statusNote: repo.fork ? "Forked Repository" : undefined,
      priority: customIndex !== -1 ? customIndex : featuredMeta?.priority ?? 999,
    };
  });

  // Sort featured projects first by priority, then by stars/recency
  return mapped
    .sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return b.stars - a.stars;
    })
    .map(({ priority: _priority, ...rest }) => rest);
}

export async function fetchGitHubProjects(): Promise<{
  projects: PortfolioProject[];
  error: string | null;
}> {
  try {
    const res = await fetch(GITHUB_REPOS_URL, {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 3600 },
    });

    if (res.status === 403 || res.status === 429) {
      return {
        projects: [],
        error: "GitHub API rate limit reached. Please try again shortly or visit GitHub directly.",
      };
    }

    if (!res.ok) {
      return {
        projects: [],
        error: `Unable to load repositories from GitHub (status ${res.status}).`,
      };
    }

    const repos: GitHubRepo[] = await res.json();
    return {
      projects: mapReposToProjects(repos),
      error: null,
    };
  } catch {
    return {
      projects: [],
      error: "Network error while fetching repositories from GitHub.",
    };
  }
}
