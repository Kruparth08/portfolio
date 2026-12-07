"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ExternalLink, Loader2 } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import { GithubIcon } from "@/components/SocialIcons";
import { PortfolioProject, ProjectCategory } from "@/types";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Frontend",
  "Full Stack",
  "Python / Backend",
  "Other",
];

export default function AllProjectsPage() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [loading, setLoading] = useState(true);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadAllProjects() {
      try {
        const res = await fetch(
          "https://api.github.com/users/Kruparth08/repos?sort=updated&per_page=100",
          {
            headers: { Accept: "application/vnd.github+json" },
          }
        );

        if (!isMounted) return;

        if (res.status === 403 || res.status === 429) {
          setErrorNotice("GitHub API rate limit reached. Please try again shortly or visit GitHub directly.");
          setLoading(false);
          return;
        }

        if (!res.ok) {
          setErrorNotice("Unable to load repositories from GitHub right now.");
          setLoading(false);
          return;
        }

        const repos = await res.json();
        const { mapReposToProjects } = await import("@/lib/github");
        const mapped = mapReposToProjects(repos);

        if (isMounted) {
          setProjects(mapped);
          setLoading(false);
        }
      } catch {
        if (isMounted) {
          setErrorNotice("Network error while fetching repositories from GitHub.");
          setLoading(false);
        }
      }
    }

    loadAllProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "All") return true;
    return project.category === selectedCategory;
  });

  return (
    <div className="relative min-h-screen">
      <StarfieldBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-12 pb-20 sm:px-6 lg:px-8">
          {/* Top Back Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md border border-[#292929] bg-[#171717] px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#FF8C59] hover:text-[#FF8C59]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </Link>

            <a
              href="https://github.com/Kruparth08"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#A3A3A3] transition-colors hover:text-[#FF8C59]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>github.com/Kruparth08</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Page Title */}
          <div className="mb-8">
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-[#FF8C59] uppercase">
              All Repositories
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              GitHub Projects ({projects.length})
            </h1>
          </div>

          {/* Category Filter Tabs */}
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
                  onClick={() => setSelectedCategory(category)}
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

          {errorNotice && (
            <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#292929] bg-[#171717] p-4 text-xs text-[#A3A3A3]">
              <AlertCircle className="h-4 w-4 shrink-0 text-[#FF8C59]" />
              <p>{errorNotice}</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#FF8C59]" />
              <p className="mt-3 text-xs text-[#A3A3A3]">Loading all GitHub repositories...</p>
            </div>
          )}

          {!loading && filteredProjects.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}

          {!loading && filteredProjects.length === 0 && (
            <div className="rounded-lg border border-[#292929] bg-[#171717] py-16 text-center">
              <p className="text-sm text-[#F5F5F5]">No repositories found in this category.</p>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
