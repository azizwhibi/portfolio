"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight, Briefcase, Check, Copy, Languages, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { LanyardCard } from "@/components/ui/LanyardCard";
import { Reveal } from "@/components/ui/Reveal";
import { portfolioData } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

type CopyField = "email" | "phone";

const focusAreas = ["Agentic AI", "AIOps", "Automated code validation"];

export function About() {
  const about = portfolioData.about;
  const [copied, setCopied] = useState<CopyField | null>(null);

  const copy = useCallback(async (field: CopyField, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => {
        setCopied((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      // Clipboard unavailable — keep button idle.
    }
  }, []);

  const languagesText = portfolioData.languages
    .map((lang) => `${lang.language} ${lang.level.toLowerCase()}`)
    .join(" · ");

  return (
    <section id="about" className="section about-section">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-left">
            <Reveal as="p" className="section-tag">
              01 — Profile
            </Reveal>
            <Reveal as="h2" mask delay={1} className="title-section about-title">
              Hi, I&rsquo;m <span className="serif-accent">Aziz.</span>
            </Reveal>

            <Reveal delay={2} className="focus-chips">
              {focusAreas.map((area, index) => (
                <span key={area} className="focus-chip">
                  <span className="num">{String(index + 1).padStart(2, "0")}</span>
                  {area}
                </span>
              ))}
            </Reveal>

            <Reveal as="p" delay={2} className="about-lead">
              {about.summary}
            </Reveal>

            <Reveal delay={3} className="about-actions">
              <a
                href={portfolioData.cvs[1].pdfUrl}
                download={portfolioData.cvs[1].downloadName}
                className="btn-primary"
              >
                Download CV
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Visit Aziz's GitHub profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Visit Aziz's LinkedIn profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </Reveal>

            <Reveal as="p" delay={4} className="about-body">
              {about.experience}
            </Reveal>
            <Reveal as="p" delay={5} className="about-interests">
              {about.interests}
            </Reveal>
          </div>

          <div className="about-center">
            <Reveal delay={1}>
              <LanyardCard />
            </Reveal>
          </div>

          <div className="about-right">
            <Reveal delay={2}>
              <div className="facts-card">
                <div className="facts-head">
                  <span className="eyebrow">Facts</span>
                  <span className="chip">05 entries</span>
                </div>
                <div className="facts-body">
                  <div className="fact-row">
                    <span className="fact-icon" aria-hidden="true">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div className="fact-text">
                      <span className="fact-label">Location</span>
                      <span className="fact-value">{portfolioData.location}</span>
                    </div>
                  </div>

                  <div className="fact-row">
                    <span className="fact-icon" aria-hidden="true">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="fact-text">
                      <span className="fact-label">Email</span>
                      <span className="fact-value">
                        <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
                      </span>
                    </div>
                    <button
                      type="button"
                      className={cn("facts-copy", copied === "email" && "is-done")}
                      aria-label={copied === "email" ? "Email address copied" : "Copy email address"}
                      onClick={() => copy("email", portfolioData.email)}
                    >
                      {copied === "email" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="fact-row">
                    <span className="fact-icon" aria-hidden="true">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="fact-text">
                      <span className="fact-label">Phone</span>
                      <span className="fact-value">
                        <a href={`tel:${portfolioData.phone.replace(/\s+/g, "")}`}>{portfolioData.phone}</a>
                      </span>
                    </div>
                    <button
                      type="button"
                      className={cn("facts-copy", copied === "phone" && "is-done")}
                      aria-label={copied === "phone" ? "Phone number copied" : "Copy phone number"}
                      onClick={() => copy("phone", portfolioData.phone)}
                    >
                      {copied === "phone" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="fact-row">
                    <span className="fact-icon" aria-hidden="true">
                      <Languages className="w-4 h-4" />
                    </span>
                    <div className="fact-text">
                      <span className="fact-label">Languages</span>
                      <span className="fact-value is-muted">{languagesText}</span>
                    </div>
                  </div>

                  <div className="fact-row">
                    <span className="fact-icon" aria-hidden="true">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <div className="fact-text">
                      <span className="fact-label">Status</span>
                      <span className="fact-value is-muted">Open to Agentic AI &amp; software quality roles</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={3}>
              <figure className="quote-card">
                <span className="quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="quote-text">
                  I focus on turning LLM, deep learning, and machine learning capabilities into reliable,
                  production-ready systems.
                </blockquote>
                <figcaption className="quote-attr">Aziz Ouhibi · Career objective</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
