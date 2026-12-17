"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, FileText, X } from "lucide-react";
import espritImg from "@/esprit.jpg";
import { JourneyTimeline } from "@/components/ui/JourneyTimeline";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, type CertificateItem } from "@/lib/portfolio-data";

export function Journey() {
  const certifications = portfolioData.education.certifications;
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [campusOpen, setCampusOpen] = useState(false);
  const isCertOpen = selectedCert !== null;
  const certCloseRef = useRef<HTMLButtonElement>(null);
  const campusCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isCertOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    certCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCertOpen]);

  useEffect(() => {
    if (!campusOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCampusOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    campusCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [campusOpen]);

  return (
    <section id="journey" className="section">
      <div className="wrap">
        <SectionHeading
          index="04"
          tag="Journey"
          title="Experience &"
          accent="education."
          lead="Roles, internships, academic milestones and certifications — the path so far."
        />

        <Reveal className="next-callout">
          <div>
            <span className="eyebrow">Next step</span>
            <p className="next-callout-title">
              Open to full-time Agentic AI, AIOps &amp; software quality opportunities.
            </p>
          </div>
          <a href="#contact" className="btn-primary btn-sm">
            Let&rsquo;s talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </Reveal>

        <JourneyTimeline onViewCampus={() => setCampusOpen(true)} />

        <div className="journey-block">
          <div className="journey-block-head">
            <div>
              <Reveal as="p" className="section-tag">
                Certifications — {String(certifications.length).padStart(2, "0")}
              </Reveal>
              <Reveal as="h3" mask delay={1} className="journey-block-title">
                Verified <span className="serif-accent">credentials.</span>
              </Reveal>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Languages">
              {portfolioData.languages.map((lang) => (
                <span key={lang.language} className="chip">
                  {lang.language} · {lang.level}
                </span>
              ))}
            </div>
          </div>

          <ul className="cert-flood">
            {certifications.map((cert, index) => {
              const hasPreview = Boolean(cert.image);
              return (
                <li key={cert.id}>
                  <div className="flood-row">
                    <button
                      type="button"
                      className="flood-main-btn"
                      onClick={() => {
                        if (hasPreview) setSelectedCert(cert);
                      }}
                      disabled={!hasPreview}
                      aria-label={hasPreview ? `View ${cert.name} certificate` : cert.name}
                    >
                      <span className="flood-num">{String(index + 1).padStart(2, "0")}</span>
                      <span className="flood-main">
                        <span className="flood-title">{cert.name}</span>
                        <span className="flood-mute">
                          {cert.issuer} · {cert.date || cert.year}
                        </span>
                      </span>
                      {hasPreview ? (
                        <span className="flood-arrow" aria-hidden="true">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      ) : null}
                    </button>

                    <div className="flood-actions">
                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flood-action"
                          aria-label={`Verify ${cert.name} credential`}
                        >
                          Verify
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : null}
                      {cert.pdfUrl ? (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flood-action"
                          aria-label={`Open ${cert.name} PDF`}
                        >
                          PDF
                          <FileText className="w-3 h-3" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {selectedCert ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.name}
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-shell is-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">
                {selectedCert.name}
                <span className="modal-sub">
                  {selectedCert.issuer} · {selectedCert.date || selectedCert.year}
                </span>
              </h3>
              <button
                ref={certCloseRef}
                type="button"
                className="modal-close"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="modal-body modal-image-wrap">
              {selectedCert.image ? (
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  width={1400}
                  height={990}
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="w-auto max-w-full h-auto max-h-[66svh] rounded-lg shadow-xl object-contain bg-white"
                  priority
                />
              ) : null}
            </div>
            <div className="modal-foot">
              <p className="modal-desc">{selectedCert.description}</p>
              <div className="modal-foot-links">
                {selectedCert.pdfUrl ? (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    View PDF
                  </a>
                ) : null}
                {selectedCert.verifyUrl ? (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Verify credential
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {campusOpen ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="ESPRIT campus"
          onClick={() => setCampusOpen(false)}
        >
          <div className="modal-shell is-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">
                ESPRIT
                <span className="modal-sub">Ariana, Tunisia · Campus</span>
              </h3>
              <button
                ref={campusCloseRef}
                type="button"
                className="modal-close"
                aria-label="Close campus image"
                onClick={() => setCampusOpen(false)}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="modal-body modal-image-wrap">
              <Image
                src={espritImg}
                alt="ESPRIT campus"
                width={922}
                height={738}
                className="w-auto max-w-full h-auto max-h-[70svh] rounded-lg object-contain shadow-xl"
                priority
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
