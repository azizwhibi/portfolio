"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Activity,
  ArrowUpRight,
  Boxes,
  Cloud,
  FlaskConical,
  FolderCode,
  Gamepad2,
  Layers,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/lib/markdown-loader";
import {
  getShowcaseProjects,
  type ShowcaseIconKey,
  type ShowcaseProject,
} from "@/lib/project-showcase";
import { cn } from "@/lib/utils";

const ICONS: Record<ShowcaseIconKey, ReactNode> = {
  smartphone: <Smartphone className="w-5 h-5" />,
  server: <Server className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  activity: <Activity className="w-5 h-5" />,
  shield: <ShieldCheck className="w-5 h-5" />,
  workflow: <Workflow className="w-5 h-5" />,
  flask: <FlaskConical className="w-5 h-5" />,
  cloud: <Cloud className="w-5 h-5" />,
  boxes: <Boxes className="w-5 h-5" />,
  gamepad: <Gamepad2 className="w-5 h-5" />,
  folder: <FolderCode className="w-5 h-5" />,
};

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

function ProjectArt({ item }: { item: ShowcaseProject }) {
  const style = { "--tone": item.tone } as CSSProperties;
  const tech = item.tech;

  if (item.art === "fan") {
    return (
      <div className="case-fan project-art project-art--fan" style={style} aria-hidden="true">
        <div className="case-fan-card case-fan-card--0">
          <div className="fan-inner fan-inner--ink">
            <span className="fan-kicker">{item.project.category}</span>
            <span className="fan-glyph fan-glyph--ghost">{item.glyph.slice(0, 1)}</span>
            <span className="fan-rule" />
            <span className="fan-line" />
            <span className="fan-line fan-line--short" />
            <span className="fan-line" />
            <span className="fan-foot-tag">{tech[0] ?? item.glyph}</span>
          </div>
        </div>
        <div className="case-fan-card case-fan-card--1">
          <div className="fan-inner fan-inner--hero">
            <span className="fan-kicker">{item.year}</span>
            <span className="fan-glyph fan-glyph--main">{item.glyph}</span>
            <span className="fan-name">{item.title}</span>
            <span className="fan-rule" />
            <ul className="fan-facts">
              {item.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="case-fan-card case-fan-card--2">
          <div className="fan-inner fan-inner--paper">
            <span className="fan-kicker">{item.glyph} · stack</span>
            <div className="fan-bars">
              {tech.slice(0, 5).map((name, barIndex) => (
                <span key={name} style={{ "--h": `${34 + ((barIndex * 17) % 42)}%` } as CSSProperties} />
              ))}
            </div>
            <span className="fan-rule" />
            <span className="fan-line" />
            <span className="fan-line fan-line--short" />
            <span className="fan-foot-tag">{tech[1] ?? item.project.category}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-art project-art--screen" style={style} aria-hidden="true">
      <div className="pa-top">
        <span className="pa-window">
          <i />
          <i />
          <i />
        </span>
        <span className="pa-repo">{item.repo ?? item.project.id}</span>
        <span className="pa-year">{item.year}</span>
      </div>
      <div className="pa-main">
        <div className="pa-copy">
          <span className="pa-kicker">{item.project.category}</span>
          <span className="pa-glyph">{item.glyph}</span>
          <span className="pa-name">{item.title}</span>
          <ul className="pa-facts">
            {item.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <div className="pa-board">
          <span className="pa-board-ring pa-board-ring--a" />
          <span className="pa-board-ring pa-board-ring--b" />
          <span className="pa-board-glyph">{item.glyph}</span>
          <div className="pa-board-rows">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="pa-foot">
        {tech.slice(0, 4).map((name) => (
          <span key={name} className="pa-pill">
            {name}
          </span>
        ))}
        <span className="pa-brand">azizwhibi</span>
      </div>
    </div>
  );
}

function ShowcaseVisual({ item }: { item: ShowcaseProject }) {
  const isFan = item.art === "fan";
  return (
    <div className={cn("showcase-visual", isFan ? "is-fan" : "is-screen")} aria-hidden="true">
      {isFan ? (
        <ProjectArt item={item} />
      ) : (
        <div className="showcase-screen">
          <ProjectArt item={item} />
        </div>
      )}
    </div>
  );
}

function TechChips({ item, limit, label }: { item: ShowcaseProject; limit: number; label: string }) {
  const tech = item.tech.slice(0, limit);
  if (tech.length === 0) return null;
  return (
    <ul className="chip-row" aria-label={label}>
      {tech.map((name) => (
        <li key={name}>
          <span className="chip">{name}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectActions({ item, label }: { item: ShowcaseProject; label: string }) {
  if (!item.project.github) {
    return (
      <div className="showcase-actions">
        <span className="showcase-soon">Link coming soon</span>
      </div>
    );
  }
  return (
    <div className="showcase-actions">
      <a
        href={item.project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary showcase-repo-btn"
        aria-label={label}
      >
        <GithubIcon className="w-4 h-4" />
        View repository
        <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  );
}

function ShowcaseEyebrow({ item, index }: { item: ShowcaseProject; index: number }) {
  return (
    <p className="eyebrow showcase-eyebrow">
      <span className="showcase-idx">{formatIndex(index)}</span>
      <span>{item.year}</span>
      {index === 0 ? <span className="chip-ink">Featured</span> : null}
    </p>
  );
}

function OtherCard({ item, index }: { item: ShowcaseProject; index: number }) {
  return (
    <article className="other-card" style={{ "--tone": item.tone } as CSSProperties}>
      <div className="other-head" aria-hidden="true">
        <span className="other-year">{item.year}</span>
        <span className="other-icon">{ICONS[item.icon]}</span>
        <span className="other-num">{formatIndex(index)}</span>
      </div>
      <div className="other-body">
        <h3 className="other-title">{item.title}</h3>
        <p className="other-tagline">{item.tagline}</p>
        <p className="other-desc">{item.project.description}</p>
        <TechChips item={item} limit={4} label={`${item.title} tech stack`} />
        {item.project.github ? (
          <a
            href={item.project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="other-link"
            aria-label={`View ${item.title} repository on GitHub`}
          >
            View repository
            <span className="other-link-arrow" aria-hidden="true">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function Projects({ initialProjects }: { initialProjects: Project[] }) {
  const { featured, other } = useMemo(() => getShowcaseProjects(initialProjects), [initialProjects]);
  const [active, setActive] = useState(0);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const activeIndex = Math.min(active, Math.max(featured.length - 1, 0));

  useEffect(() => {
    if (featured.length === 0) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    let observer: IntersectionObserver | null = null;

    const connect = () => {
      observer?.disconnect();
      observer = null;
      if (!mq.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((entry) => entry.isIntersecting);
          if (visible.length === 0) return;
          const mid = window.innerHeight / 2;
          visible.sort((a, b) => {
            const aMid = a.boundingClientRect.top + a.boundingClientRect.height / 2;
            const bMid = b.boundingClientRect.top + b.boundingClientRect.height / 2;
            return Math.abs(aMid - mid) - Math.abs(bMid - mid);
          });
          const index = Number((visible[0].target as HTMLElement).dataset.index);
          if (Number.isInteger(index)) setActive(index);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      itemRefs.current.forEach((item) => {
        if (item) observer?.observe(item);
      });
    };

    connect();
    mq.addEventListener("change", connect);
    return () => {
      mq.removeEventListener("change", connect);
      observer?.disconnect();
    };
  }, [featured.length]);

  const progress = featured.length > 0 ? ((activeIndex + 1) / featured.length) * 100 : 0;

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

        {featured.length === 0 && other.length === 0 ? (
          <div className="showcase-empty">
            <p className="showcase-soon">Projects are being updated — check back soon.</p>
          </div>
        ) : null}

        {featured.length > 0 ? (
          <>
            <div className="showcase">
              <div className="showcase-stage-wrap">
                <div className="showcase-stage">
                  <div className="showcase-meta">
                    <span key={`count-${activeIndex}`} className="showcase-count tabular">
                      {formatIndex(activeIndex)} / {String(featured.length).padStart(2, "0")}
                    </span>
                    <span className="showcase-progress" aria-hidden="true">
                      <span style={{ width: `${progress}%` }} />
                    </span>
                    <span key={`title-${activeIndex}`} className="showcase-current">
                      {featured[activeIndex].title}
                    </span>
                  </div>
                  <div className="showcase-frames">
                    {featured.map((item, index) => (
                      <div
                        key={item.project.id}
                        className={cn(
                          "showcase-frame",
                          index === activeIndex && "is-active",
                          index < activeIndex && "is-past"
                        )}
                        aria-hidden={index !== activeIndex}
                      >
                        <ShowcaseVisual item={item} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <ol className="showcase-list" aria-label="Featured projects">
                {featured.map((item, index) => (
                  <li
                    key={item.project.id}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    data-index={index}
                    className={cn("showcase-item", index === activeIndex && "is-active")}
                  >
                    <ShowcaseEyebrow item={item} index={index} />
                    <h3 className="showcase-title">{item.title}</h3>
                    <p className="showcase-tagline">{item.tagline}</p>
                    <p className="showcase-desc">{item.project.description}</p>
                    <TechChips item={item} limit={6} label={`${item.title} tech stack`} />
                    <ProjectActions
                      item={item}
                      label={`View ${item.title} repository on GitHub`}
                    />
                  </li>
                ))}
              </ol>
            </div>

            <div className="showcase-mobile">
              {featured.map((item, index) => (
                <article key={item.project.id} className="showcase-card">
                  <ShowcaseVisual item={item} />
                  <div className="showcase-card-body">
                    <ShowcaseEyebrow item={item} index={index} />
                    <h3 className="showcase-title">{item.title}</h3>
                    <p className="showcase-tagline">{item.tagline}</p>
                    <p className="showcase-desc">{item.project.description}</p>
                    <TechChips item={item} limit={6} label={`${item.title} tech stack`} />
                    <ProjectActions
                      item={item}
                      label={`View ${item.title} repository on GitHub`}
                    />
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : null}

        {other.length > 0 ? (
          <div className="other-projects">
            <div className="other-head-row">
              <p className="eyebrow">Other projects · {String(other.length).padStart(2, "0")}</p>
              <span className="other-rule" aria-hidden="true" />
            </div>
            <div className="other-grid" data-cols={other.length % 3 === 0 ? "3" : "2"}>
              {other.map((item, index) => (
                <OtherCard key={item.project.id} item={item} index={index} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
