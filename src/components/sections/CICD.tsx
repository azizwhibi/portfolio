import { Check, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/lib/portfolio-data";

const stageNotes = [
  "Every commit triggers validation against the project's quality gates.",
  "Agentic AI reviews diffs and flags risky patterns before merge.",
  "Automated test suites verify behaviour and guard critical paths.",
  "ML and LLM models scan pipeline logs for anomalies in real time.",
  "A Python/Flask dashboard centralises logs, diagnostics and impact metrics.",
  "Healthy builds move through automated, auditable deployment workflows.",
];

const stackTags = [
  "Agentic AI",
  "ML / LLM anomaly detection",
  "GitHub Actions",
  "Python / Flask",
  "Docker Compose",
  "Observability",
  "Automated code validation",
];

export function CICD() {
  const { cicd } = portfolioData;
  const stages = cicd.pipelineStages;

  return (
    <section id="aiops" className="section">
      <div className="wrap">
        <SectionHeading
          index="05"
          tag="AIOps"
          title="Intelligent"
          accent="delivery."
          lead={cicd.description}
        />

        <Reveal className="aiops-panel">
          <div className="aiops-panel-head">
            <div>
              <span className="aiops-kicker">
                <span className="aiops-kicker-dot" aria-hidden="true" />
                Tunisie Telecom · DevOps &amp; AIOps internship
              </span>
              <h3 className="title-card mt-5 max-w-2xl">{cicd.title}</h3>
            </div>
            <span className="chip">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Quality gates on every push
            </span>
          </div>

          <div className="aiops-pipeline" aria-label="Delivery pipeline stages">
            {stages.map((stage, index) => (
              <div key={stage} className="aiops-step">
                <span className="aiops-step-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="aiops-step-title">{stage}</p>
                  <p className="aiops-step-text">{stageNotes[index] ?? ""}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="aiops-grid">
            <div className="aiops-card">
              <p className="aiops-card-title">Tunisie Telecom internship highlights</p>
              <ul className="aiops-highlights">
                {cicd.tunisieTelecomHighlights.map((highlight, index) => (
                  <li key={index}>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="aiops-card">
              <p className="aiops-card-title">Measured impact</p>
              <div className="aiops-stats">
                <div className="aiops-stat">
                  <p className="aiops-stat-value">30%</p>
                  <p className="aiops-stat-label">Faster incident diagnosis</p>
                </div>
                <div className="aiops-stat">
                  <p className="aiops-stat-value">15 h</p>
                  <p className="aiops-stat-label">Saved every month via automation</p>
                </div>
              </div>
              <div className="aiops-tags">
                {stackTags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
