import type { ElementType, ReactNode } from "react";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiC,
  SiCplusplus,
  SiPhp,
  SiSpringboot,
  SiNodedotjs,
  SiNestjs,
  SiReact,
  SiAngular,
  SiHtml5,
  SiCss,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiGithub,
  SiAndroid,
  SiFirebase,
  SiJenkins,
  SiFlutter,
  SiGithubactions,
  SiSwift,
  SiKotlin,
  SiEthereum,
  SiNextdotjs,
  SiSymfony,
  SiSolidity,
  SiKubernetes,
  SiPandas,
  SiScikitlearn,
  SiSocketdotio,
  SiOpenstreetmap,
  SiJsonwebtokens,
  SiMongoose,
  SiLinux,
  SiJetpackcompose,
  SiMaterialdesign,
  SiIpfs,
  SiSwagger,
  SiExpress,
  SiScipy,
  SiGunicorn,
  SiSqlite,
  SiPassport,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import { BsFiletypeSql } from "react-icons/bs";
import { BiLogoFlask } from "react-icons/bi";
import { cn } from "@/lib/utils";

export interface TechMeta {
  icon: ElementType | null;
  color: string;
  mono: string;
}

interface TechEntry extends TechMeta {
  key: string;
  aliases?: string[];
}

const TECH_ENTRIES: TechEntry[] = [
  { key: "Java", icon: FaJava, color: "#e76f00", mono: "Jv" },
  { key: "TypeScript", icon: SiTypescript, color: "#3178c6", mono: "TS" },
  { key: "JavaScript", icon: SiJavascript, color: "#ca8a04", mono: "JS", aliases: ["js"] },
  { key: "Python", icon: SiPython, color: "#3776ab", mono: "Py" },
  { key: "C", icon: SiC, color: "#64748b", mono: "C" },
  { key: "C++", icon: SiCplusplus, color: "#00599c", mono: "C++", aliases: ["cpp"] },
  { key: "PHP", icon: SiPhp, color: "#777bb4", mono: "PHP" },
  { key: "Spring Boot", icon: SiSpringboot, color: "#6db33f", mono: "SB", aliases: ["spring", "springboot"] },
  { key: "Node.js", icon: SiNodedotjs, color: "#5fa04e", mono: "Nd", aliases: ["node", "nodejs"] },
  { key: "NestJS", icon: SiNestjs, color: "#e0234e", mono: "Ns", aliases: ["nest", "nestjs validationpipe", "validationpipe"] },
  { key: "Express", icon: SiExpress, color: "#4b5563", mono: "Ex", aliases: ["expressjs"] },
  { key: "React", icon: SiReact, color: "#0891b2", mono: "Re" },
  { key: "Angular", icon: SiAngular, color: "#dd0031", mono: "Ng" },
  { key: "HTML5", icon: SiHtml5, color: "#e34f26", mono: "H5", aliases: ["html"] },
  { key: "CSS3", icon: SiCss, color: "#1572b6", mono: "C3", aliases: ["css"] },
  { key: "MySQL", icon: SiMysql, color: "#4479a1", mono: "My" },
  { key: "MongoDB", icon: SiMongodb, color: "#47a248", mono: "Mo", aliases: ["mongo"] },
  { key: "PostgreSQL", icon: SiPostgresql, color: "#4169e1", mono: "Pg", aliases: ["postgres"] },
  { key: "Docker", icon: SiDocker, color: "#2496ed", mono: "Do" },
  { key: "Docker Compose", icon: SiDocker, color: "#2496ed", mono: "DC", aliases: ["dockercompose"] },
  { key: "Git", icon: SiGit, color: "#f05032", mono: "Gt" },
  { key: "GitHub", icon: SiGithub, color: "#7d8590", mono: "GH" },
  { key: "GitHub Actions", icon: SiGithubactions, color: "#2088ff", mono: "GA", aliases: ["githubactions"] },
  { key: "AWS", icon: null, color: "#ff9900", mono: "AWS", aliases: ["amazon web services"] },
  { key: "Android", icon: SiAndroid, color: "#34a853", mono: "An" },
  { key: "Firebase", icon: SiFirebase, color: "#f59e0b", mono: "Fb", aliases: ["firebase admin sdk/fcm", "firebase admin", "fcm"] },
  { key: "Jenkins", icon: SiJenkins, color: "#d33833", mono: "Jk" },
  { key: "Flutter", icon: SiFlutter, color: "#02569b", mono: "Fl" },
  { key: "React Native", icon: TbBrandReactNative, color: "#0891b2", mono: "RN", aliases: ["reactnative"] },
  { key: "Swift", icon: SiSwift, color: "#f05138", mono: "Sw" },
  { key: "SwiftUI", icon: SiSwift, color: "#f05138", mono: "SU", aliases: ["swift ui"] },
  { key: "Kotlin", icon: SiKotlin, color: "#7f52ff", mono: "Kt" },
  { key: "SQL", icon: BsFiletypeSql, color: "#d97706", mono: "SQL" },
  { key: "SQLite", icon: SiSqlite, color: "#003b57", mono: "SL", aliases: ["sqlite3"] },
  { key: "Flask", icon: BiLogoFlask, color: "#64748b", mono: "Fl" },
  { key: "Gunicorn", icon: SiGunicorn, color: "#499848", mono: "Gu" },
  { key: "Next.js", icon: SiNextdotjs, color: "#6b7280", mono: "Nx", aliases: ["next", "nextjs"] },
  { key: "Symfony", icon: SiSymfony, color: "#6b7280", mono: "Sf" },
  { key: "Solidity", icon: SiSolidity, color: "#6b7280", mono: "So" },
  { key: "Ethereum", icon: SiEthereum, color: "#7b8794", mono: "Et" },
  {
    key: "Blockchain-oriented medical dossier concepts",
    icon: SiEthereum,
    color: "#7b8794",
    mono: "BC",
    aliases: ["blockchain"],
  },
  { key: "Kubernetes", icon: SiKubernetes, color: "#326ce5", mono: "K8" },
  { key: "Pandas", icon: SiPandas, color: "#6366f1", mono: "Pd" },
  { key: "SciPy", icon: SiScipy, color: "#8ca0ff", mono: "Sp" },
  { key: "Scikit-learn", icon: SiScikitlearn, color: "#f7931e", mono: "SK", aliases: ["scikitlearn", "sklearn"] },
  { key: "Socket.IO", icon: SiSocketdotio, color: "#25c2a0", mono: "IO", aliases: ["socketio", "socket io", "@nestjs/websockets", "nestjs/websockets", "websockets"] },
  { key: "OpenStreetMap", icon: SiOpenstreetmap, color: "#7ebc6f", mono: "OSM", aliases: ["openstreetmap address search"] },
  { key: "JWT", icon: SiJsonwebtokens, color: "#a855f7", mono: "JWT", aliases: ["json web token", "jsonwebtoken", "@nestjs/jwt", "nestjs/jwt", "passport/jwt strategy"] },
  { key: "Passport", icon: SiPassport, color: "#34e27a", mono: "Pa" },
  { key: "Mongoose", icon: SiMongoose, color: "#dc2626", mono: "Mg" },
  { key: "Linux", icon: SiLinux, color: "#ca8a04", mono: "Li" },
  { key: "Jetpack Compose", icon: SiJetpackcompose, color: "#4285f4", mono: "JC", aliases: ["compose"] },
  { key: "Material Design 3", icon: SiMaterialdesign, color: "#757575", mono: "M3", aliases: ["material design"] },
  { key: "IPFS", icon: SiIpfs, color: "#65c2cb", mono: "IPFS" },
  { key: "Swagger", icon: SiSwagger, color: "#65a30d", mono: "Sw", aliases: ["@nestjs/swagger", "nestjs/swagger", "openapi"] },
  { key: "Hardhat", icon: null, color: "#f0b90b", mono: "HH" },
  { key: "Twilio", icon: null, color: "#f22f46", mono: "Tw" },
  { key: "Sepolia", icon: null, color: "#6366f1", mono: "Sp" },
  { key: "Retrofit", icon: null, color: "#16a34a", mono: "Rf" },
  { key: "OkHttp", icon: null, color: "#16a34a", mono: "Ok" },
  { key: "REST APIs", icon: null, color: "#059669", mono: "API", aliases: ["rest api", "rest", "apis", "restapis", "rest apis"] },
  { key: "REST API", icon: null, color: "#059669", mono: "API", aliases: ["restapi"] },
  { key: "Spring", icon: SiSpringboot, color: "#6db33f", mono: "Sp" },
];

function normalizeTechName(name: string): string {
  return name
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const TECH_LOOKUP = new Map<string, TechEntry>();
for (const entry of TECH_ENTRIES) {
  TECH_LOOKUP.set(normalizeTechName(entry.key), entry);
  for (const alias of entry.aliases ?? []) {
    TECH_LOOKUP.set(normalizeTechName(alias), entry);
  }
}

export function makeMonogram(name: string): string {
  const cleaned = name
    .replace(/[()]/g, " ")
    .replace(/[^a-zA-Z0-9+#.\s-]/g, " ")
    .trim();
  const words = cleaned
    .split(/[\s.-]+/)
    .filter((word) => word.length > 0 && !/^(and|of|the|for|with|or|in)$/i.test(word));
  if (words.length === 0) return "?";
  if (words.length === 1) {
    const word = words[0].replace(/[^a-zA-Z0-9]/g, "");
    return (word.slice(0, 2) || words[0].slice(0, 2)).toUpperCase();
  }
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function resolveTech(name: string): TechMeta & { known: boolean } {
  const entry = TECH_LOOKUP.get(normalizeTechName(name));
  if (entry) {
    return { icon: entry.icon, color: entry.color, mono: entry.mono, known: true };
  }
  return { icon: null, color: "hsl(var(--foreground))", mono: makeMonogram(name), known: false };
}

export const ICON_MAP: Record<string, ElementType> = Object.fromEntries(
  TECH_ENTRIES.filter((entry) => entry.icon !== null).map((entry) => [entry.key, entry.icon as ElementType])
);

interface TechGlyphProps {
  name: string;
  className?: string;
}

/**
 * Renders the brand icon for a technology, or a mono monogram fallback
 * when no icon exists in react-icons.
 */
export function TechGlyph({ name, className }: TechGlyphProps): ReactNode {
  const tech = resolveTech(name);
  const Icon = tech.icon;
  return (
    <span className={cn("tech-glyph", className)} aria-hidden="true">
      {Icon ? <Icon /> : <span className="tech-glyph-mono">{tech.mono}</span>}
    </span>
  );
}
