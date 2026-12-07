"use client";

import { motion, useReducedMotion } from "motion/react";
import { Code2, Layers, ShieldCheck, Sparkles } from "lucide-react";

const FOCUS_POINTS = [
  {
    icon: Code2,
    title: "What I Build",
    description:
      "Full-stack web applications using React.js, Node.js, Express.js, and MongoDB, along with RESTful APIs and backend services in Python and FastAPI.",
  },
  {
    icon: Sparkles,
    title: "What I'm Exploring",
    description:
      "AI-powered application workflows and modern frontend architectures, including Next.js, to build faster and more capable interfaces.",
  },
  {
    icon: ShieldCheck,
    title: "Security Mindset",
    description:
      "Studying web application security and cybersecurity fundamentals to write safer, more resilient code from the ground up.",
  },
  {
    icon: Layers,
    title: "System & Architecture",
    description:
      "Breaking down complex requirements into clean database schemas, modular REST APIs, and maintainable frontend components.",
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-t border-[#292929] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.25em] text-[#FF8C59] uppercase">
            01 / About
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Background &amp; Focus
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Editorial Left Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-5"
          >
            <p className="text-lg leading-relaxed text-[#F5F5F5]">
              I&apos;m currently pursuing a{" "}
              <span className="text-[#FF8C59] font-medium">
                Bachelor of Computer Applications (BCA)
              </span>{" "}
              at Som-Lalit Institute of Computer Application, where I am in my fifth semester
              (third year).
            </p>
            <p className="text-base leading-relaxed text-[#A3A3A3]">
              My main development focus is Full-Stack Web Development. I enjoy taking an idea from
              database schema design and API implementation all the way to a clean, responsive user
              interface.
            </p>
            <p className="text-base leading-relaxed text-[#A3A3A3]">
              Alongside my core MERN stack work, I have hands-on experience with Python and FastAPI,
              and I&apos;m actively deepening my understanding of modern frontend patterns,
              AI-powered applications, and web application security.
            </p>
          </motion.div>

          {/* Structured Right Column */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {FOCUS_POINTS.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.title}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.06 }}
                  className="rounded-lg border border-[#292929] bg-[#171717]/90 backdrop-blur-sm p-5 transition-colors hover:border-[#FF8C59]/60 hover:shadow-[0_10px_28px_-12px_rgba(255,140,89,0.15)]"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#292929] bg-[#000000] text-[#FF8C59]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F5F5]">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
