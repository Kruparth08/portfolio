import { ProjectCategory } from "@/types";

export interface FeaturedProjectMeta {
  displayName: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  languages: string[];
  liveUrl?: string;
  priority: number;
}

/**
 * Custom display order for your repositories (top to bottom / left to right).
 * Add or reorder GitHub repository names here (case-insensitive, spaces/underscores/hyphens normalized).
 * Repositories not listed here will appear after these in order of last update.
 */
export const PROJECT_ORDER: string[] = [
  "br-hydraulic-solutions",
  "coderoom",
  "coderoom-interview",
  "pixelcipher",
  "sql-diagram-generator",
  "khelsetu",
];

/**
 * Known featured projects for Kruparth08.
 * Matched case-insensitively against GitHub repository names.
 */
export const FEATURED_PROJECTS: Record<string, FeaturedProjectMeta> = {
  "br-hydraulic-solutions": {
    displayName: "BR Hydraulic Solutions",
    description:
      "MERN-based client website featuring product management, an admin dashboard, MongoDB persistence, Cloudinary media storage, JWT authentication, and inquiry management.",
    category: "Full Stack",
    languages: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT"],
    priority: 1,
  },
  coderoom: {
    displayName: "CodeRoom",
    description:
      "Collaborative coding interview platform with a React frontend, real-time collaboration, video calling, chat, and coding assessment functionality.",
    category: "Full Stack",
    languages: ["React", "Node.js", "WebRTC", "Socket.io"],
    priority: 2,
  },
  "coderoom-interview": {
    displayName: "CodeRoom Interview",
    description:
      "Collaborative coding interview platform with a React frontend, real-time collaboration, video calling, chat, and coding assessment functionality.",
    category: "Full Stack",
    languages: ["React", "Node.js", "WebRTC", "Socket.io"],
    priority: 2,
  },
  pixelcipher: {
    displayName: "PixelCipher",
    description:
      "Client-side image steganography web app built with React, Vite, and Tailwind CSS using AES-GCM encryption and PBKDF2 key derivation to hide and reveal messages.",
    category: "Frontend",
    languages: ["React", "Vite", "Tailwind CSS", "Web Crypto API"],
    liveUrl: "https://pixel-ciphers.vercel.app/",
    priority: 3,
  },
  "sql-diagram-generator": {
    displayName: "SQL Diagram Generator",
    description:
      "Interactive database schema visualization tool with a React frontend and a Python FastAPI backend powered by SQLGlot.",
    category: "Python / Backend",
    languages: ["React", "Python", "FastAPI", "SQLGlot"],
    priority: 4,
  },
  khelsetu: {
    displayName: "KhelSetu",
    description:
      "Sports event management platform with e-commerce functionality, AI-powered features, and multiple user roles.",
    category: "Full Stack",
    languages: ["React", "Node.js", "MongoDB", "AI"],
    priority: 5,
  },
};
