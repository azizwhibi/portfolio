"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechGlyph } from "@/components/ui/TechIcons";
import { portfolioData } from "@/lib/portfolio-data";
import type { Project } from "@/lib/markdown-loader";
import { cn } from "@/lib/utils";

type SkillFamilyKey = keyof typeof portfolioData.skills;
type FilterKey = SkillFamilyKey | "all";

interface FamilyMeta {
  key: FilterKey;
  label: string;
  color: string;
  description: string;
}

const FAMILY_META: FamilyMeta[] = [
  {
    key: "all",
    label: "All",
    color: "hsl(var(--foreground))",
    description: "Every technology and practice across Aziz's engineering toolkit.",
  },
  {
    key: "aiAndAgents",
    label: "AI & Agents",
    color: "#db2777",
    description: "Applied across agentic workflows, LLM integrations, RAG pipelines and AIOps automation.",
  },
  {
    key: "programmingLanguages",
    label: "Languages",
    color: "#2563eb",
    description: "Core languages used across backend services, mobile apps and automation tooling.",
  },
  {
    key: "backendAndApis",
    label: "Backend & APIs",
    color: "#059669",
    description: "Powers APIs, authentication flows and data services behind Aziz's projects.",
  },
  {
    key: "mobileDevelopment",
    label: "Mobile",
    color: "#d97706",
    description: "Used to ship native and cross-platform mobile experiences with polished UI.",
  },
  {
    key: "webDevelopment",
    label: "Web",
    color: "#0284c7",
    description: "Used for fast, accessible web interfaces and full-stack applications.",
  },
  {
    key: "databases",
    label: "Databases",
    color: "#7c3aed",
    description: "Backing persistent storage, data modelling, integrity and traceability.",
  },
  {
    key: "cicdAndDevops",
    label: "CI/CD & DevOps",
    color: "#0f766e",
    description: "Driving automated pipelines, observability and deployment reliability.",
  },
  {
    key: "engineeringPractices",
    label: "Practices",
    color: "#4f46e5",
    description: "Embedded in daily engineering: validation, testing and delivery discipline.",
  },
];

const FAMILY_BY_KEY = new Map(FAMILY_META.map((family) => [family.key, family]));

const skillFamilies = FAMILY_META.filter(
  (family): family is FamilyMeta & { key: SkillFamilyKey } => family.key !== "all"
);

interface SkillItem {
  id: string;
  name: string;
  family: SkillFamilyKey;
  familyLabel: string;
  color: string;
}

const allSkills: SkillItem[] = [];
{
  const seen = new Set<string>();
  for (const family of skillFamilies) {
    for (const name of portfolioData.skills[family.key]) {
      const normalized = name.trim().toLowerCase();
      if (seen.has(normalized)) continue;
      seen.add(normalized);
      allSkills.push({
        id: `${family.key}-${normalized.replace(/[^a-z0-9]+/g, "-")}`,
        name,
        family: family.key,
        familyLabel: family.label,
        color: family.color,
      });
    }
  }
}

function projectsUsingSkill(skillName: string, projects: Project[]): string[] {
  const target = skillName.toLowerCase();
  const tokens = target.split(/[^a-z0-9+#]+/).filter((token) => token.length >= 2);
  return projects
    .filter((project) => {
      const haystack = `${project.title} ${project.category} ${project.technologies.join(" ")}`.toLowerCase();
      if (haystack.includes(target)) return true;
      if (tokens.length > 1) return tokens.every((token) => haystack.includes(token));
      return false;
    })
    .map((project) => project.title);
}

export function Skills({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string>(allSkills[0]?.id ?? "");

  const selectedSkill = useMemo(
    () => allSkills.find((skill) => skill.id === selectedId) ?? allSkills[0],
    [selectedId]
  );
  const selectedIndex = useMemo(
    () => allSkills.findIndex((skill) => skill.id === selectedSkill.id),
    [selectedSkill.id]
  );
  const usedIn = useMemo(
    () => projectsUsingSkill(selectedSkill.name, projects),
    [selectedSkill.name, projects]
  );

  const handleFilter = (key: FilterKey) => {
    setFilter(key);
    if (key !== "all" && selectedSkill.family !== key) {
      const first = allSkills.find((skill) => skill.family === key);
      if (first) setSelectedId(first.id);
    }
  };

  const selectedDescription =
    FAMILY_BY_KEY.get(selectedSkill.family)?.description ?? "Engineering toolkit overview.";

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading
          index="02"
          tag="Skills"
          title="Tools &"
          accent="expertise."
          lead="Technologies and practices I work with across Agentic AI, AIOps, full-stack systems, and automated code validation."
        />

        <div className="skills-layout">
          <div className="skills-main">
            <div className="skill-filters" role="group" aria-label="Filter skills by family">
              {FAMILY_META.map((family) => {
                const count =
                  family.key === "all"
                    ? allSkills.length
                    : allSkills.filter((skill) => skill.family === family.key).length;
                const isOn = filter === family.key;
                return (
                  <button
                    key={family.key}
                    type="button"
                    className={cn("skill-filter", isOn && "is-on")}
                    style={{ "--fam": family.color } as CSSProperties}
                    aria-pressed={isOn}
                    onClick={() => handleFilter(family.key)}
                  >
                    <span className="skill-filter-dot" aria-hidden="true" />
                    {family.label}
                    <span className="skill-filter-count">{String(count).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </div>

            <Reveal className="ptable">
              {allSkills.map((skill, index) => {
                const isDim = filter !== "all" && skill.family !== filter;
                const isActive = selectedSkill.id === skill.id && !isDim;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={cn("ptile", isActive && "is-active", isDim && "is-dim")}
                    style={
                      {
                        "--brand": skill.color,
                        "--d-sm": `${Math.min(index, 12) * 28}ms`,
                      } as CSSProperties
                    }
                    onMouseEnter={() => setSelectedId(skill.id)}
                    onFocus={() => setSelectedId(skill.id)}
                    onClick={() => setSelectedId(skill.id)}
                    aria-pressed={isActive}
                    aria-label={`${skill.name} — ${skill.familyLabel}`}
                  >
                    <span className="ptile-top">
                      <span className="ptile-idx">{String(index + 1).padStart(2, "0")}</span>
                      <span className="ptile-branddot" aria-hidden="true" />
                    </span>
                    <span className="ptile-logo">
                      <TechGlyph name={skill.name} />
                    </span>
                    <span className="ptile-bottom">
                      <span className="ptile-name">{skill.name}</span>
                      <span className="ptile-family">
                        <span className="ptile-family-dot" aria-hidden="true" />
                        {skill.familyLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </Reveal>
          </div>

          <aside className="skill-inspector-wrap" aria-label="Selected skill details">
            <div className="skill-inspector" style={{ "--brand": selectedSkill.color } as CSSProperties}>
              <div className="skill-inspector-head">
                <span className="skill-inspector-num">
                  {String(selectedIndex + 1).padStart(2, "0")} / {allSkills.length}
                </span>
                <div className="inspector-logo">
                  <TechGlyph name={selectedSkill.name} />
                </div>
              </div>
              <div className="skill-inspector-body">
                <span className="skill-inspector-fam">{selectedSkill.familyLabel}</span>
                <h3 className="skill-inspector-name">{selectedSkill.name}</h3>
                <p className="skill-inspector-desc">{selectedDescription}</p>

                {usedIn.length > 0 ? (
                  <div className="skill-inspector-used">
                    <span className="eyebrow">Used in</span>
                    <div className="skill-used-list">
                      {usedIn.slice(0, 4).map((title) => (
                        <span key={title} className="skill-used-chip">
                          {title}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="skill-inspector-foot">
                  <span>Static overview</span>
                  <span>Hover or focus to inspect</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
