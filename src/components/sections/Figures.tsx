import { Award, Briefcase, Clock, Layers, Timer } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

const figures = [
  {
    icon: Layers,
    value: 6,
    pad: 2,
    suffix: "",
    title: "Projects",
    note: "Selected builds",
  },
  {
    icon: Briefcase,
    value: 3,
    pad: 2,
    suffix: "",
    title: "Experience roles",
    note: "Industry & internships",
  },
  {
    icon: Award,
    value: 6,
    pad: 2,
    suffix: "",
    title: "Certifications",
    note: "AWS · Hedera · NVIDIA",
  },
  {
    icon: Timer,
    value: 30,
    pad: 2,
    suffix: "%",
    title: "Faster diagnosis",
    note: "Tunisie Telecom · AIOps",
  },
  {
    icon: Clock,
    value: 15,
    pad: 2,
    suffix: "h",
    title: "Saved per month",
    note: "CI/CD automation",
  },
];

export function Figures() {
  return (
    <section className="figures-strip" aria-label="Key figures">
      <div className="wrap">
        <div className="figures-grid">
          {figures.map((figure, index) => {
            const Icon = figure.icon;
            return (
              <Reveal key={figure.title} delay={index} className="h-full">
                <div className="figure-card h-full">
                  <span className="figure-icon" aria-hidden="true">
                    <Icon className="w-4 h-4" />
                  </span>
                  <p className="figure-value">
                    <CountUp value={figure.value} pad={figure.pad} suffix={figure.suffix} />
                  </p>
                  <p className="figure-title">{figure.title}</p>
                  <p className="figure-note">{figure.note}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
