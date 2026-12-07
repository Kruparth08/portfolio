"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Atom,
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Palette,
  Route,
  Send,
  Server,
  Shield,
  Sparkles,
  Table,
  Terminal,
  Webhook,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { skillCategories } from "@/data/skills";

const ICON_MAP: Record<
  string,
  LucideIcon | React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  layers: Layers,
  wind: Wind,
  server: Server,
  route: Route,
  terminal: Terminal,
  zap: Zap,
  database: Database,
  table: Table,
  "git-branch": GitBranch,
  github: GithubIcon,
  send: Send,
  webhook: Webhook,
  key: KeyRound,
  cloud: Cloud,
  sparkles: Sparkles,
  shield: Shield,
  lock: Lock,
};

interface MarqueeSkill {
  name: string;
  status: "used" | "learning";
  iconKey: string;
  categoryLabel: string;
}

const ALL_SKILLS: MarqueeSkill[] = skillCategories.flatMap((cat) =>
  cat.items.map((item) => ({
    ...item,
    categoryLabel: cat.title
      .replace(" Development", "")
      .replace(" & Technologies", "")
      .toUpperCase(),
  }))
);

const ROW_1 = ALL_SKILLS.slice(0, 7);
const ROW_2 = ALL_SKILLS.slice(7, 14);
const ROW_3 = ALL_SKILLS.slice(14);

function SkillPill({ skill }: { skill: MarqueeSkill }) {
  const Icon = ICON_MAP[skill.iconKey] || Code2;
  const isLearning = skill.status === "learning";

  return (
    <div
      className={`group flex min-w-[205px] shrink-0 items-center gap-3.5 rounded-xl border px-5 py-3.5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF8C59]/70 hover:shadow-[0_8px_24px_-10px_rgba(255,140,89,0.25)] ${
        isLearning
          ? "border-[#FF8C59]/40 bg-[#171717]/95"
          : "border-[#292929] bg-[#171717]/95"
      }`}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#292929] bg-[#000000] text-[#A3A3A3] transition-colors group-hover:border-[#FF8C59]/40 group-hover:text-[#FF8C59]">
        <Icon className="h-4.5 w-4.5" />
      </div>

      <div className="min-w-0">
        <span className="block truncate text-sm font-bold tracking-wide text-[#F5F5F5] uppercase group-hover:text-[#FF8C59] transition-colors">
          {skill.name}
        </span>
        <p className="mt-0.5 truncate font-mono text-[10px] tracking-wider text-[#A3A3A3]">
          {skill.categoryLabel}
        </p>
      </div>
    </div>
  );
}

function SkillMarqueeRow({
  items,
  direction,
}: {
  items: MarqueeSkill[];
  direction: "left" | "right";
}) {
  return (
    <div className="marquee-row relative flex overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex w-max ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {/* Track A */}
        <div className="flex shrink-0 gap-4 pr-4">
          {items.map((skill, idx) => (
            <SkillPill key={`a-${skill.name}-${idx}`} skill={skill} />
          ))}
        </div>
        {/* Track B (exact duplicate for seamless -50% loop) */}
        <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
          {items.map((skill, idx) => (
            <SkillPill key={`b-${skill.name}-${idx}`} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-t border-[#292929] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.25em] text-[#FF8C59] uppercase">
            03 / Skills
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Technical Stack
          </h2>
        </motion.div>

        {/* Alternating Infinite Marquee Rows */}
        <div className="space-y-4">
          <SkillMarqueeRow items={ROW_1} direction="right" />
          <SkillMarqueeRow items={ROW_2} direction="left" />
          <SkillMarqueeRow items={ROW_3} direction="right" />
        </div>
      </div>
    </section>
  );
}
