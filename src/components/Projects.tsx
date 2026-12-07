"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { AlertCircle, ArrowRight, ExternalLink, Loader2 } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { GithubIcon } from "@/components/SocialIcons";
import { PortfolioProject, ProjectCategory } from "@/types";
import { FEATURED_PROJECTS } from "@/data/projects";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Frontend",
  "Full Stack",
  "Python / Backend",
  "Other",
];

const FALLBACK_PROJECTS: PortfolioProject[] = [
  {
    id: "fallback-br",
    name: "br-hydraulic-solutions",
    displayName: FEATURED_PROJECTS["br-hydraulic-solutions"].displayName,
    description: FEATURED_PROJECTS["br-hydraulic-solutions"].description,
    languages: FEATURED_PROJECTS["br-hydraulic-solutions"].languages,
    category: FEATURED_PROJECTS["br-hydraulic-solutions"].category,
    stars: 0,
    updatedAt: "Active",
    githubUrl: "https://github.com/Kruparth08",
    featured: true,
  },
  {
    id: "fallback-coderoom",
    name: "coderoom-interview",
    displayName: FEATURED_PROJECTS["coderoom-interview"].displayName,
    description: FEATURED_PROJECTS["coderoom-interview"].description,
    languages: FEATURED_PROJECTS["coderoom-interview"].languages,
    category: FEATURED_PROJECTS["coderoom-interview"].category,
    stars: 0,
    updatedAt: "Active",
    githubUrl: "https://github.com/Kruparth08",
    featured: true,
  },
  {
    id: "fallback-pixelcipher",
    name: "PixelCipher",
    displayName: FEATURED_PROJECTS["pixelcipher"].displayName,
    description: FEATURED_PROJECTS["pixelcipher"].description,
    languages: FEATURED_PROJECTS["pixelcipher"].languages,
    category: FEATURED_PROJECTS["pixelcipher"].category,
    stars: 0,
    updatedAt: "Active",
    githubUrl: "https://github.com/Kruparth08/PixelCipher",
    liveUrl: FEATURED_PROJECTS["pixelcipher"].liveUrl,
    featured: true,
  },
  {
    id: "fallback-sql",
    name: "sql-diagram-generator",
    displayName: FEATURED_PROJECTS["sql-diagram-generator"].displayName,
    description: FEATURED_PROJECTS["sql-diagram-generator"].description,
    languages: FEATURED_PROJECTS["sql-diagram-generator"].languages,
    category: FEATURED_PROJECTS["sql-diagram-generator"].category,
    stars: 0,
    updatedAt: "Active",
    githubUrl: "https://github.com/Kruparth08",
    featured: true,
  },
];

const FEATURED_LIMIT = 3;

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [loading, setLoading] = useState(true);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadProjects() {
      try {
        const res = await fetch("https://api.github.com/users/Kruparth08/repos?sort=updated&per_page=100", {
          headers: { Accept: "application/vnd.github+json" },
        });

        if (!isMounted) return;

        if (res.status === 403 || res.status === 429) {
          setErrorNotice("GitHub API rate limit reached. Displaying featured projects while direct GitHub link remains available.");
          setProjects(FALLBACK_PROJECTS);
          setLoading(false);
          return;
        }

        if (!res.ok) {
          setErrorNotice("Could not load latest repositories dynamically. Showing featured projects.");
          setProjects(FALLBACK_PROJECTS);
          setLoading(false);
          return;
        }

        const repos = await res.json();
        const { mapReposToProjects } = await import("@/lib/github");
        const mapped = mapReposToProjects(repos);

        if (isMounted) {
          setProjects(mapped.length > 0 ? mapped : FALLBACK_PROJECTS);
          setLoading(false);
        }
      } catch {
        if (isMounted) {
          setErrorNotice("Network issue loading GitHub repositories. Showing featured projects.");
          setProjects(FALLBACK_PROJECTS);
          setLoading(false);
        }
      }
    }

    loadProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "All") return true;
    return project.category === selectedCategory;
  });

  const visibleProjects = filteredProjects.slice(0, FEATURED_LIMIT);

  const handleCategoryChange = (category: ProjectCategory) => {
    setSelectedCategory(category);
  };

  return (
    <section
      id="projects"
      className="border-t border-[#292929] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-[#FF8C59] uppercase">
              04 / Projects
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              GitHub Repositories
            </h2>
          </div>

          <a
            href="https://github.com/Kruparth08"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#A3A3A3] transition-colors hover:text-[#FF8C59]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>View all on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2 border-b border-[#292929] pb-4">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#FF8C59] text-[#000000]"
                    : "border border-[#292929] bg-[#171717] text-[#A3A3A3] hover:border-[#FF8C59]/60 hover:text-[#F5F5F5]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded px-1.5 py-0.2 font-mono text-[10px] ${
                    isActive ? "bg-[#000000]/20 text-[#000000]" : "bg-[#000000] text-[#A3A3A3]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Notice if rate-limited or degraded */}
        {errorNotice && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#292929] bg-[#171717] p-4 text-xs text-[#A3A3A3]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#FF8C59]" />
            <p>{errorNotice}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#FF8C59]" />
            <p className="mt-3 text-xs text-[#A3A3A3]">Retrieving public GitHub repositories...</p>
          </div>
        )}

        {/* Projects Grid (3 projects) */}
        {!loading && visibleProjects.length > 0 && (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {/* See All Projects Button */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-md bg-[#FF8C59] px-6 py-3 text-sm font-semibold text-[#000000] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff9c70]"
              >
                <span>See All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <div className="rounded-lg border border-[#292929] bg-[#171717] py-16 text-center">
            <p className="text-sm text-[#F5F5F5]">No repositories found in this category.</p>
            <p className="mt-1 text-xs text-[#A3A3A3]">
              Switch back to &quot;All&quot; to explore all projects.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
