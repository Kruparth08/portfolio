import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Building responsive, accessible user interfaces",
    items: [
      { name: "HTML", status: "used", iconKey: "code" },
      { name: "CSS", status: "used", iconKey: "palette" },
      { name: "JavaScript", status: "used", iconKey: "braces" },
      { name: "React.js", status: "used", iconKey: "atom" },
      { name: "Next.js", status: "learning", iconKey: "layers" },
      { name: "Tailwind CSS", status: "used", iconKey: "wind" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Designing APIs, server logic, and authentication",
    items: [
      { name: "Node.js", status: "used", iconKey: "server" },
      { name: "Express.js", status: "used", iconKey: "route" },
      { name: "Python", status: "used", iconKey: "terminal" },
      { name: "FastAPI", status: "used", iconKey: "zap" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Data modeling, querying, and persistence",
    items: [
      { name: "MongoDB", status: "used", iconKey: "database" },
      { name: "SQL", status: "used", iconKey: "table" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    subtitle: "Version control, API testing, and cloud services",
    items: [
      { name: "Git", status: "used", iconKey: "git-branch" },
      { name: "GitHub", status: "used", iconKey: "github" },
      { name: "Postman", status: "used", iconKey: "send" },
      { name: "REST APIs", status: "used", iconKey: "webhook" },
      { name: "JWT Authentication", status: "used", iconKey: "key" },
      { name: "Cloudinary", status: "used", iconKey: "cloud" },
    ],
  },
  {
    id: "interests",
    title: "Other Interests",
    subtitle: "Areas I am actively exploring and studying",
    items: [
      { name: "AI-powered applications", status: "learning", iconKey: "sparkles" },
      { name: "Web Application Security", status: "learning", iconKey: "shield" },
      { name: "Cybersecurity fundamentals", status: "learning", iconKey: "lock" },
    ],
  },
];
