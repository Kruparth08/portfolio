"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink, GitFork, Globe, Star, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { PortfolioProject } from "@/types";

interface ProjectCardProps {
  project: PortfolioProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#292929] bg-[#171717]/90 backdrop-blur-sm transition-colors duration-200 hover:border-[#FF8C59]/70 hover:shadow-[0_12px_32px_-12px_rgba(255,140,89,0.18)]"
    >
      <div>
        {/* Project Visual Preview */}
        <div className="relative h-40 w-full overflow-hidden border-b border-[#292929] bg-[#0A0A0A]">
          {project.screenshot ? (
            <Image
              src={project.screenshot}
              alt={`${project.displayName} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-3.5">
              {/* Subtle grid background inside preview */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#29292933_1px,transparent_1px),linear-gradient(to_bottom,#29292933_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#FF8C59]/10 blur-xl transition-all duration-300 group-hover:bg-[#FF8C59]/20"
              />

              {/* Mini browser / terminal top bar */}
              <div className="relative z-10 flex items-center justify-between rounded border border-[#292929] bg-[#121212]/90 px-2.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#292929] group-hover:bg-[#FF8C59]/80 transition-colors" />
                  <span className="h-2 w-2 rounded-full bg-[#292929]" />
                  <span className="h-2 w-2 rounded-full bg-[#292929]" />
                </div>
                <div className="flex items-center gap-1.5 truncate pl-2 font-mono text-[10px] text-[#A3A3A3]">
                  {project.liveUrl ? (
                    <>
                      <Globe className="h-3 w-3 shrink-0 text-[#FF8C59]" />
                      <span className="truncate">
                        {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </span>
                    </>
                  ) : (
                    <>
                      <Terminal className="h-3 w-3 shrink-0 text-[#FF8C59]" />
                      <span className="truncate">Kruparth08/{project.name}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Center preview focal */}
              <div className="relative z-10 my-auto flex items-center justify-between pt-2">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#FF8C59] uppercase">
                    {project.category}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F5F5] line-clamp-1">
                    {project.displayName}
                  </p>
                </div>
                {project.liveUrl && (
                  <span className="shrink-0 rounded border border-[#FF8C59]/30 bg-[#FF8C59]/10 px-2 py-0.5 font-mono text-[10px] text-[#FF8C59]">
                    Live
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 pb-0">
          {/* Header: Type Badges & Stars */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {project.featured && (
                <span className="rounded bg-[#FF8C59]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FF8C59] border border-[#FF8C59]/30">
                  Featured
                </span>
              )}

              {project.isFork && (
                <span className="inline-flex items-center gap-1 rounded bg-[#000000] px-2 py-0.5 font-mono text-[10px] text-[#A3A3A3] border border-[#292929]">
                  <GitFork className="h-3 w-3" />
                  Fork
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-[#A3A3A3]">
              {project.stars > 0 && (
                <span className="inline-flex items-center gap-1 font-mono text-xs">
                  <Star className="h-3.5 w-3.5 fill-[#FF8C59] text-[#FF8C59]" />
                  {project.stars}
                </span>
              )}
            </div>
          </div>

          {/* Project Title */}
          <h3 className="mt-3 text-lg font-semibold text-[#F5F5F5] group-hover:text-[#FF8C59] transition-colors">
            {project.displayName}
          </h3>

          {/* Project Description */}
          <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3] line-clamp-3">
            {project.description}
          </p>

          {/* Technology Badges */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.languages.map((tech) => (
              <span
                key={tech}
                className="rounded bg-[#000000] px-2 py-1 font-mono text-[11px] text-[#A3A3A3] border border-[#292929] transition-colors group-hover:border-[#292929]/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Action Buttons */}
      <div className="mt-6 flex items-center justify-between border-t border-[#292929] px-6 py-4">
        <span className="font-mono text-xs text-[#A3A3A3]/70">
          Updated {project.updatedAt}
        </span>

        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.displayName} source code on GitHub`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A3A3A3] transition-colors hover:text-[#FF8C59]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>Code</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo of ${project.displayName}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF8C59] transition-colors hover:text-[#ff9c70]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
