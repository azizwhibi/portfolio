"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin, Plus } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

interface TimelineStop {
  id: string;
  kind: "work" | "edu";
  year: string;
  period: string;
  title: string;
  org: string;
  location: string;
  points?: readonly string[];
  details?: readonly string[];
  tags?: readonly string[];
}

const edu = portfolioData.education;

const timelineStops: TimelineStop[] = [
  ...portfolioData.experience.map((exp, index) => ({
    id: `work-${index}`,
    kind: "work" as const,
    year: exp.period.match(/\d{4}/)?.[0] ?? "",
    period: exp.period,
    title: exp.role,
    org: exp.company,
    location: exp.location,
    points: exp.responsibilities.slice(0, 2),
    details: exp.responsibilities.slice(2),
  })),
  {
    id: "esprit-engineering",
    kind: "edu",
    year: edu.espretEngineering.period.match(/\d{4}/)?.[0] ?? "",
    period: edu.espretEngineering.period,
    title: edu.espretEngineering.program,
    org: "ESPRIT",
    location: edu.espretEngineering.location,
    tags: edu.espretEngineering.coursework,
  },
  {
    id: "esprit-preparatory",
    kind: "edu",
    year: edu.espretPreparatory.period.match(/\d{4}/)?.[0] ?? "",
    period: edu.espretPreparatory.period,
    title: edu.espretPreparatory.program,
    org: "ESPRIT",
    location: edu.espretPreparatory.location,
  },
  {
    id: "lycee",
    kind: "edu",
    year: edu.lyceeJendouba.year,
    period: edu.lyceeJendouba.year,
    title: edu.lyceeJendouba.qualification,
    org: "Lycée de Jendouba",
    location: edu.lyceeJendouba.location,
  },
];

export function JourneyTimeline({ onViewCampus }: { onViewCampus: () => void }) {
  const tlRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const tl = tlRef.current;
      if (!tl) return;
      const vh = window.innerHeight;
      const rect = tl.getBoundingClientRect();
      const total = rect.height;
      const passed = vh * 0.62 - rect.top;
      const progress = total > 0 ? Math.max(0, Math.min(1, passed / total)) : 0;
      tl.style.setProperty("--tl-progress", progress.toFixed(4));

      for (const stop of stopRefs.current) {
        if (!stop) continue;
        const stopRect = stop.getBoundingClientRect();
        stop.classList.toggle("is-lit", stopRect.top <= vh * 0.72);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={tlRef} className="tl">
      <div className="tl-list">
        <span className="tl-spine" aria-hidden="true" />
        <span className="tl-spine-fill" aria-hidden="true" />
        <ol className="tl-stops">
          {timelineStops.map((stop, index) => (
            <li
              key={stop.id}
              ref={(el) => {
                stopRefs.current[index] = el;
              }}
              className="tl-stop"
            >
              <div className="tl-when">
                <span className="tl-year">{stop.year}</span>
                {stop.period !== stop.year ? <p className="tl-date">{stop.period}</p> : null}
              </div>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-fade">
                <div className="card-p tl-card">
                  <h3 className="tl-role">{stop.title}</h3>
                  <p className="tl-org">
                    {stop.org}
                    <span>
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {stop.location}
                    </span>
                  </p>

                  {stop.points && stop.points.length > 0 ? (
                    <ul className="tl-points">
                      {stop.points.map((point, pointIndex) => (
                        <li key={pointIndex}>{point}</li>
                      ))}
                    </ul>
                  ) : null}

                  {stop.details && stop.details.length > 0 ? (
                    <details className="tl-details">
                      <summary>
                        More responsibilities
                        <Plus className="tl-caret w-3 h-3" aria-hidden="true" />
                      </summary>
                      <div className="tl-details-body">
                        <ul className="tl-points">
                          {stop.details.map((point, pointIndex) => (
                            <li key={pointIndex}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  ) : null}

                  {stop.tags && stop.tags.length > 0 ? (
                    <div className="tl-tags">
                      {stop.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {stop.id === "esprit-engineering" ? (
                    <button type="button" className="tl-campus-btn link-underline" onClick={onViewCampus}>
                      View ESPRIT campus
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
