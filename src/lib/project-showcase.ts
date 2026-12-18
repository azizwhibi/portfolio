import type { Project } from "@/lib/markdown-loader";

export type ShowcaseGroup = "featured" | "other";
export type ShowcaseArt = "fan" | "screen";
export type ShowcaseIconKey =
  | "smartphone"
  | "server"
  | "layers"
  | "activity"
  | "shield"
  | "workflow"
  | "flask"
  | "cloud"
  | "boxes"
  | "gamepad"
  | "folder";

interface CategoryMeta {
  color: string;
  icon: ShowcaseIconKey;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  "Full-Stack": { color: "#6d28d9", icon: "boxes" },
  Security: { color: "#7c3aed", icon: "shield" },
  "AI/AIOps": { color: "#db2777", icon: "activity" },
  Game: { color: "#dc2626", icon: "gamepad" },
  Mobile: { color: "#d97706", icon: "smartphone" },
  Backend: { color: "#059669", icon: "server" },
  "Backend and Mobile": { color: "#2563eb", icon: "layers" },
  DevOps: { color: "#0f766e", icon: "workflow" },
  Testing: { color: "#4f46e5", icon: "flask" },
  Cloud: { color: "#0284c7", icon: "cloud" },
};

const DEFAULT_CATEGORY: CategoryMeta = { color: "#52525b", icon: "folder" };

interface PresentationEntry {
  title: string;
  tagline: string;
  year: string;
  group: ShowcaseGroup;
  art: ShowcaseArt;
  glyph: string;
  repo?: string;
  facts?: string[];
}

const PRESENTATION: Record<string, PresentationEntry> = {
  devarena: {
    title: "DevArena",
    tagline: "Full-stack coding arena — live 1v1 battles, quizzes & community",
    year: "2026",
    group: "featured",
    art: "fan",
    glyph: "DA",
    repo: "azizwhibi/DEVARENA",
    facts: ["1v1 battles", "SSE chat", "Offline PWA"],
  },
  "buenaguard-ai": {
    title: "BuenaGuard AI",
    tagline: "Google Workspace security, DLP & zero-trust onboarding copilot",
    year: "2026",
    group: "featured",
    art: "screen",
    glyph: "BG",
    repo: "azizwhibi/buenaguard-ai",
    facts: ["GDPR / DSGVO DLP", "4 MCP tools", "Live & mock modes"],
  },
  "tunweather-ai": {
    title: "TunWeather AI",
    tagline: "Document-grounded weather RAG in English, French & Arabic",
    year: "2026",
    group: "featured",
    art: "fan",
    glyph: "TW",
    repo: "azizwhibi/TunWeatherAi",
    facts: ["7 Tunisian cities", "EN · FR · AR", "Page citations"],
  },
  "last-line-defense": {
    title: "Last Line Defense",
    tagline: "Unity 6 URP scaffold for a last-line defense game",
    year: "2026",
    group: "featured",
    art: "screen",
    glyph: "LL",
    repo: "azizwhibi/LastLineDefense",
    facts: ["Unity 6", "URP", "Input System"],
  },
  "karhebti-android": {
    title: "Karhebti Android",
    tagline: "Vehicle maintenance, documents & garages — native Android",
    year: "2025–2026",
    group: "other",
    art: "screen",
    glyph: "KA",
  },
  "karhebti-backend": {
    title: "Karhebti Backend",
    tagline: "NestJS platform API — auth, vehicles, garages & marketplace",
    year: "2025–2026",
    group: "other",
    art: "screen",
    glyph: "KB",
  },
  "karhebti-ios": {
    title: "Karhebti iOS",
    tagline: "Vehicle maintenance tracking — native SwiftUI",
    year: "2025–2026",
    group: "other",
    art: "screen",
    glyph: "KI",
  },
  tunisie_telecom: {
    title: "CI/CD AI Anomaly Detection",
    tagline: "AIOps observability & anomaly detection for CI/CD pipelines",
    year: "2026",
    group: "other",
    art: "screen",
    glyph: "CI",
  },
  arabsoft: {
    title: "Arabsoft RN AI Assistant",
    tagline: "React Native + Spring Boot company knowledge chatbot",
    year: "2025",
    group: "other",
    art: "screen",
    glyph: "AR",
  },
  vet_contract: {
    title: "Vet Contract",
    tagline: "Permissioned Ethereum contract for veterinary health records",
    year: "2026",
    group: "other",
    art: "screen",
    glyph: "VC",
  },
};

const FEATURED_ORDER = ["devarena", "buenaguard-ai", "tunweather-ai", "last-line-defense"];
const OTHER_ORDER = [
  "karhebti-android",
  "karhebti-backend",
  "karhebti-ios",
  "tunisie_telecom",
  "arabsoft",
  "vet_contract",
];

export interface ShowcaseProject {
  project: Project;
  title: string;
  tagline: string;
  year: string;
  group: ShowcaseGroup;
  art: ShowcaseArt;
  glyph: string;
  tone: string;
  icon: ShowcaseIconKey;
  tech: string[];
  repo?: string;
  facts: string[];
}

function cleanTechName(tech: string): string {
  return tech
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]/g, "$1")
    .trim();
}

export function getProjectTech(project: Project, limit = 6): string[] {
  const cleaned = project.technologies.map(cleanTechName).filter((tech) => tech.length > 0);
  return Array.from(new Set(cleaned)).slice(0, limit);
}

function titleGlyph(title: string): string {
  const words = title
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 0);
  if (words.length === 0) return "PR";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function resolveProject(project: Project): ShowcaseProject {
  const entry = PRESENTATION[project.id];
  const category = CATEGORY_META[project.category] ?? DEFAULT_CATEGORY;
  return {
    project,
    title: entry?.title ?? project.title,
    tagline: entry?.tagline ?? project.category,
    year: entry?.year ?? project.date ?? "—",
    group: entry?.group ?? (project.featured ? "featured" : "other"),
    art: entry?.art ?? "screen",
    glyph: entry?.glyph ?? titleGlyph(project.title),
    tone: category.color,
    icon: category.icon,
    tech: getProjectTech(project, 6),
    repo: entry?.repo,
    facts: entry?.facts ?? [],
  };
}

function sortByOrder(items: ShowcaseProject[], order: string[]): ShowcaseProject[] {
  const rank = (id: string) => {
    const index = order.indexOf(id);
    return index === -1 ? order.length : index;
  };
  return [...items].sort((a, b) => rank(a.project.id) - rank(b.project.id));
}

export function getShowcaseProjects(projects: Project[]): {
  featured: ShowcaseProject[];
  other: ShowcaseProject[];
} {
  const resolved = projects.map(resolveProject);
  return {
    featured: sortByOrder(
      resolved.filter((item) => item.group === "featured"),
      FEATURED_ORDER
    ),
    other: sortByOrder(
      resolved.filter((item) => item.group === "other"),
      OTHER_ORDER
    ),
  };
}
