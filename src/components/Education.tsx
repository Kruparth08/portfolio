"use client";

import { motion, useReducedMotion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { educationData } from "@/data/education";

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="border-t border-[#292929] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.25em] text-[#FF8C59] uppercase">
            02 / Education
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Academic Background
          </h2>
        </motion.div>

        <div className="space-y-5">
          {educationData.map((item, index) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative rounded-lg border border-[#292929] bg-[#171717]/90 backdrop-blur-sm p-6 transition-colors hover:border-[#FF8C59]/60 hover:shadow-[0_10px_28px_-12px_rgba(255,140,89,0.15)] sm:p-7"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#000000] text-[#FF8C59] sm:flex">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-medium tracking-wider text-[#FF8C59] uppercase">
                      {item.level}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-[#F5F5F5] sm:text-xl">
                      {item.qualification}
                    </h3>
                    <p className="mt-1 text-sm text-[#A3A3A3]">{item.institution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <span className="rounded-md border border-[#292929] bg-[#000000] px-3 py-1 font-mono text-xs text-[#A3A3A3]">
                    {item.year}
                  </span>
                  {item.result && (
                    <span
                      className={`rounded-md px-3 py-1 font-mono text-xs font-medium ${
                        item.isCurrent
                          ? "bg-[#FF8C59]/15 text-[#FF8C59] border border-[#FF8C59]/30"
                          : "bg-[#000000] text-[#F5F5F5] border border-[#292929]"
                      }`}
                    >
                      {item.result}
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A3A3A3] sm:pl-14">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
