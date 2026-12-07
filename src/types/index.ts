export interface EducationItem {
  id: string;
  level: string;
  qualification: string;
  institution: string;
  year: string;
  result?: string;
  description: string;
  isCurrent?: boolean;
}

export interface SkillItem {
  name: string;
  status: "used" | "learning";
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export type ProjectCategory = "All" | "Frontend" | "Full Stack" | "Python / Backend" | "Other";

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  topics?: string[];
}

export interface PortfolioProject {
  id: number | string;
  name: string;
  displayName: string;
  description: string;
  languages: string[];
  category: Exclude<ProjectCategory, "All">;
  stars: number;
  updatedAt: string;
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  isFork?: boolean;
  statusNote?: string;
  screenshot?: string;
}
