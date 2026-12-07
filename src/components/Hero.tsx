"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || "";

export default function Hero({ hasProfileImage = false }: { hasProfileImage?: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(!hasProfileImage);
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);

  const handleResumeDownload = async () => {
    setResumeNotice(null);
    try {
      const res = await fetch("/resume.pdf", { method: "HEAD" });
      if (res.ok) {
        const link = document.createElement("a");
        link.href = "/resume.pdf";
        link.download = "Kruparth_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setResumeNotice("Resume PDF will be available here once added to /public/resume.pdf.");
      }
    } catch {
      setResumeNotice("Resume PDF will be available here once added to /public/resume.pdf.");
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-16 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Central Portrait with Seamless Dark Vignette & Ambient Glow */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6 flex items-center justify-center sm:mb-8"
        >
          {/* Soft ambient orange backlight behind portrait */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.04, 1], opacity: [0.55, 0.8, 0.55] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(255,140,89,0.28)_0%,rgba(255,140,89,0.08)_45%,rgba(0,0,0,0)_72%)] blur-2xl"
          />

          {/* Portrait Container */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="group relative h-80 w-64 overflow-hidden rounded-2xl border border-[#292929] bg-[#171717] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] transition-all duration-300 hover:border-[#FF8C59]/70 hover:shadow-[0_20px_60px_-15px_rgba(255,140,89,0.35)] sm:h-[380px] sm:w-76 md:h-[420px] md:w-[340px]"
          >
            {!imageError ? (
              <>
                <Image
                  src="/images/profile.png"
                  alt="Kruparth — Full-Stack Developer"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 640px) 256px, (max-width: 768px) 304px, 340px"
                  className="object-cover object-top select-none grayscale contrast-[1.05] transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:scale-105"
                  onError={() => setImageError(true)}
                />

                {/* Subtle bottom fade only, keeping face crisp and unobstructed */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#000000]/85 via-[#000000]/30 to-transparent"
                />

                {/* Subtle orange corner accents on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-[#FF8C59] opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-tl-md"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#FF8C59] opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-br-md"
                />
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#292929] bg-[#171717]/80 p-6 text-center backdrop-blur-sm">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#292929] bg-[#000000] text-xl font-semibold text-[#FF8C59]">
                  K
                </div>
                <p className="text-sm font-medium text-[#F5F5F5]">Portrait Placeholder</p>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  Place your photo at{" "}
                  <code className="text-[#FF8C59]">public/images/profile.png</code>
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* Title & Intro */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 -mt-4 max-w-2xl"
        >
          <p className="mb-3 font-mono text-xs font-semibold tracking-[0.28em] text-[#FF8C59] uppercase sm:text-sm">
            FULL-STACK DEVELOPER
          </p>

          <h1 className="sr-only">Kruparth — Full-Stack Developer Portfolio</h1>

          <p className="text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
            I&apos;m a BCA student and Full-Stack Developer interested in building practical web
            applications using modern technologies. I work primarily with React, Node.js, Express
            and MongoDB, with additional experience in Python and FastAPI. I&apos;m also exploring
            AI-powered applications and cybersecurity.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-[#FF8C59] px-6 py-3 text-sm font-semibold text-[#000000] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff9c70]"
          >
            Explore My Work
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleResumeDownload}
            className="inline-flex items-center gap-2 rounded-md border border-[#292929] bg-[#171717] px-6 py-3 text-sm font-semibold text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF8C59] hover:text-[#FF8C59]"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </button>
        </motion.div>

        {resumeNotice && (
          <p className="mt-3 text-xs text-[#A3A3A3]" role="status">
            {resumeNotice}
          </p>
        )}

        {/* Social Links */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-7 flex items-center gap-5"
        >
          <a
            href="https://github.com/Kruparth08"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex items-center gap-2 text-sm text-[#A3A3A3] transition-colors hover:text-[#FF8C59]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <span className="h-3.5 w-px bg-[#292929]" aria-hidden="true" />

          {LINKEDIN_URL ? (
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 text-sm text-[#A3A3A3] transition-colors hover:text-[#FF8C59]"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          ) : (
            <span
              title="Add NEXT_PUBLIC_LINKEDIN_URL to .env.local to link your LinkedIn profile"
              className="inline-flex items-center gap-2 text-sm text-[#A3A3A3]/60 cursor-not-allowed"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn (Profile URL Pending)</span>
            </span>
          )}
        </motion.div>
      </div>
    </section>
  );
}
