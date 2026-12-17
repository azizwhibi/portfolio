"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ChevronDown, ChevronUp, ExternalLink, RotateCcw, Search } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechGlyph } from "@/components/ui/TechIcons";
import type { Project } from "@/lib/markdown-loader";
import { cn } from "@/lib/utils";

const CATEGORY_COLORS: Record<string, string> = {
  Mobile: "#d97706",
  Backend: "#059669",
  "Backend and Mobile": "#2563eb",
  "AI/AIOps": "#db2777",
  Security: "#7c3aed",
  DevOps: "#0f766e",
  Testing: "#4f46e5",
  Cloud: "#0284c7",
};

function cleanTechName(tech: string): string {
  return tech
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]/g, "$1")
    .trim();
}

function projectGlyph(title: string): string {
  const stopWords = new Set(["the", "a", "an", "and", "of", "for", "with"]);
  const words = title
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 0 && !stopWords.has(word.toLowerCase()));
  if (words.length === 0) return "PR";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  isExpanded: boolean;
  onToggle: () => void;
}

function ProjectCard({ project, index, total, isExpanded, onToggle }: ProjectCardProps) {
  const technologies = useMemo(() => {
    const cleaned = project.technologies.map(cleanTechName).filter((tech) => tech.length > 0);
    return Array.from(new Set(cleaned));
  }, [project.technologies]);

  const visibleTechs = isExpanded ? technologies : technologies.slice(0, 3);
  const hiddenCount = technologies.length - 3;
  const categoryColor = CATEGORY_COLORS[project.category] ?? "hsl(var(--foreground))";

  return (
    <article className="card-p project-card" style={{ "--pc": categoryColor } as CSSProperties}>
      <div className="project-cover" aria-hidden="true">
        <div className="project-cover-top">
          <span className="project-cat">{project.category}</span>
          {project.date ? <span className="project-platform">{project.date}</span> : null}
        </div>
        <span className="project-glyph">{projectGlyph(project.title)}</span>
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
      </div>

      <div className="project-body">
        <p className="project-period">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {project.category}
        </p>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        {project.keyFeatures.length > 0 ? (
          <div className="project-features">
            <p className="project-features-label">Key features</p>
            <ul>
              {project.keyFeatures.slice(0, 3).map((feature, featureIndex) => (
                <li key={featureIndex}>{feature}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="project-techs">
          {visibleTechs.map((tech) => (
            <span key={tech} className="tech-chip">
              <TechGlyph name={tech} />
              {tech}
            </span>
          ))}
          {hiddenCount > 0 ? (
            <button type="button" className="tech-toggle" aria-expanded={isExpanded} onClick={onToggle}>
              {isExpanded ? (
                <>
                  Show less
                  <ChevronUp className="w-3 h-3" />
                </>
              ) : (
                <>
                  +{hiddenCount} more
                  <ChevronDown className="w-3 h-3" />
                </>
              )}
            </button>
          ) : null}
        </div>

        <div className="project-footer">
          <div className="project-links">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                <GithubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
            ) : null}
            {project.demo ? (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                <ExternalLink className="w-3.5 h-3.5" />
                Demo
              </a>
            ) : null}
            {!project.github && !project.demo ? <span className="project-soon">Link coming soon</span> : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects({ initialProjects }: { initialProjects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set());

  const categories = useMemo(() => {
    const present = new Set(initialProjects.map((project) => project.category).filter(Boolean));
    return ["All", ...Array.from(present)];
  }, [initialProjects]);

  const filteredProjects = initialProjects
    .filter((project) => filter === "All" || project.category === filter)
    .filter((project) => {
      if (searchQuery === "") return true;
      const query = searchQuery.toLowerCase();
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
      );
    });

  const toggleProject = (projectId: string) => {
    setExpandedProjects((previous) => {
      const next = new Set(previous);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  };

  const resetFilters = () => {
    setFilter("All");
    setSearchQuery("");
  };

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHeading
          index="03"
          tag="Projects"
          title="Selected"
          accent="work."
          lead="A selection of my recent work spanning mobile development, backend services, CI/CD, and AI-powered automation."
        />

        <div className="projects-toolbar">
          <div className="projects-search">
            <span className="field-wrap">
              <Search className="field-icon w-4 h-4" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, tech, categories..."
                className="field field-with-icon"
                aria-label="Search projects"
              />
            </span>
          </div>

          <div className="projects-filters" role="group" aria-label="Filter projects by category">
            {categories.map((category) => {
              const isOn = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={cn("skill-filter", isOn && "is-on")}
                  style={{ "--fam": CATEGORY_COLORS[category] ?? "hsl(var(--foreground))" } as CSSProperties}
                  aria-pressed={isOn}
                  onClick={() => setFilter(category)}
                >
                  <span className="skill-filter-dot" aria-hidden="true" />
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="projects-count mb-4">
          {filteredProjects.length} of {initialProjects.length} projects
        </p>

        {filteredProjects.length === 0 ? (
          <div className="project-grid">
            <div className="projects-empty">
              <p className="projects-empty-title">No projects match your filters.</p>
              <p className="projects-empty-text">Try a different search term or clear the current filters.</p>
              <button type="button" className="btn-secondary btn-sm" onClick={resetFilters}>
                <RotateCcw className="w-3.5 h-3.5" />
                Reset filters
              </button>
            </div>
          </div>
        ) : (
          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index % 3} className="h-full">
                <ProjectCard
                  project={project}
                  index={index}
                  total={initialProjects.length}
                  isExpanded={expandedProjects.has(project.id)}
                  onToggle={() => toggleProject(project.id)}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
