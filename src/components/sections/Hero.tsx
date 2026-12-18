"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, ExternalLink, FileText, Hand, Mail, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import Avatar3D, { type Avatar3DHandle, type AvatarStatus } from "@/components/ui/Avatar3D";
import { portfolioData, type CvItem } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function Hero() {
  const [selectedCv, setSelectedCv] = useState<CvItem | null>(null);
  const isModalOpen = selectedCv !== null;
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const avatarRef = useRef<Avatar3DHandle>(null);
  const [avatarStatus, setAvatarStatus] = useState<AvatarStatus>("loading");
  const [greeted, setGreeted] = useState(false);

  const handleSayHi = useCallback(() => {
    if (avatarStatus !== "ready") return;
    avatarRef.current?.greet();
    setGreeted(true);
  }, [avatarStatus]);

  // Let the nav (desktop + mobile overlay) open this same CV modal.
  useEffect(() => {
    const onOpenCv = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      const cv = portfolioData.cvs.find((item) => item.id === detail) ?? portfolioData.cvs[0];
      setSelectedCv(cv);
    };
    window.addEventListener("open-cv", onOpenCv);
    return () => window.removeEventListener("open-cv", onOpenCv);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCv(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const closeModal = useCallback(() => setSelectedCv(null), []);

  const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-eyebrow hero-in" style={stagger(0)}>
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                2026 graduate — Open to Agentic AI &amp; software quality roles
              </span>
              <span className="chip">{portfolioData.location}</span>
            </div>
            <h1 className="hero-title">
              <span className="hero-line hero-in" style={stagger(1)}>
                Agentic AI,
              </span>
              <span className="hero-line hero-in serif-accent" style={stagger(2)}>
                software quality engineer.
              </span>
            </h1>
          </div>

          <div className="hero-center hero-in" style={stagger(1)}>
            <figure className="hero-media">
              <div className="hero-media-stage">
                <div className="hero-ghost" aria-hidden="true">
                  <span className="hero-ghost-l">
                    <span className="ghost-letter" style={{ "--l": 0 } as CSSProperties}>
                      A
                    </span>
                    <span className="ghost-letter" style={{ "--l": 1 } as CSSProperties}>
                      Z
                    </span>
                  </span>
                  <span className="hero-ghost-r">
                    <span className="ghost-letter" style={{ "--l": 2 } as CSSProperties}>
                      I
                    </span>
                    <span className="ghost-letter" style={{ "--l": 3 } as CSSProperties}>
                      Z
                    </span>
                  </span>
                </div>
                <span className="hero-shadow" aria-hidden="true" />
                <div
                  className="hero-stage"
                  role="img"
                  data-status={avatarStatus}
                  aria-label={
                    avatarStatus === "fallback"
                      ? "Portrait of Aziz Ouhibi"
                      : avatarStatus === "static"
                        ? "3D avatar of Aziz Ouhibi — stylized bust in a white shirt and dark blazer"
                        : "Animated 3D avatar of Aziz Ouhibi — stylized bust in a white shirt and dark blazer"
                  }
                >
                  <span className="avatar-poster" aria-hidden="true">
                    <Image
                      src="/aziz.png"
                      alt=""
                      fill
                      priority
                      sizes="(max-width: 1024px) 70vw, 420px"
                      style={{ objectFit: "cover", objectPosition: "50% 16%" }}
                    />
                  </span>
                  <Avatar3D ref={avatarRef} onStatusChange={setAvatarStatus} />
                  <button
                    type="button"
                    className="hero-stage-hit"
                    aria-hidden="true"
                    tabIndex={-1}
                    disabled={avatarStatus !== "ready"}
                    onClick={handleSayHi}
                  />
                </div>
              </div>
              <figcaption className="hero-caption-row">
                <button
                  type="button"
                  className={cn("btn-icon hero-sayhi", greeted && "is-used")}
                  aria-label="Say hi to Aziz"
                  disabled={avatarStatus !== "ready"}
                  onClick={handleSayHi}
                >
                  <Hand className="w-5 h-5" aria-hidden="true" />
                </button>
                <span className="hero-caption">Aziz Ouhibi · Ariana, Tunisia</span>
              </figcaption>
            </figure>
          </div>

          <div className="hero-right">
            <p className="hero-desc hero-in" style={stagger(3)}>
              {portfolioData.hero.description}
            </p>
            <div className="hero-actions hero-in" style={stagger(4)}>
              <a href="#projects" className="btn-primary">
                View my projects
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            </div>
            <div className="hero-cv-row hero-in" style={stagger(5)}>
              {portfolioData.cvs.map((cv) => (
                <button key={cv.id} type="button" className="hero-cv-link link-underline" onClick={() => setSelectedCv(cv)}>
                  <FileText className="w-3.5 h-3.5" />
                  {cv.label}
                </button>
              ))}
            </div>
            <div className="hero-socials hero-in" style={stagger(6)}>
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
              <a href={`mailto:${portfolioData.email}`} className="social-btn" aria-label="Email Aziz">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {selectedCv ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCv.title}
          onClick={closeModal}
        >
          <div className="modal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">
                {selectedCv.title}
                <span className="modal-sub">{selectedCv.subtitle}</span>
              </h3>
              <div className="modal-tabs" role="tablist" aria-label="CV language">
                {portfolioData.cvs.map((cv) => {
                  const isActive = cv.id === selectedCv.id;
                  return (
                    <button
                      key={cv.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={cn("modal-tab", isActive && "is-on")}
                      onClick={() => setSelectedCv(cv)}
                    >
                      {cv.id.toUpperCase()}
                    </button>
                  );
                })}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                aria-label="Close CV preview"
                onClick={closeModal}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="modal-body modal-image-wrap">
              <Image
                src={selectedCv.image}
                alt={selectedCv.title}
                width={1700}
                height={2200}
                sizes="(max-width: 768px) 100vw, 768px"
                className="w-auto max-w-full h-auto max-h-[70svh] rounded-lg shadow-xl object-contain bg-white"
                priority
              />
            </div>

            <div className="modal-foot">
              <span className="eyebrow hidden sm:inline">{selectedCv.label}</span>
              <div className="modal-foot-links">
                <a
                  href={selectedCv.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open PDF
                </a>
                <a href={selectedCv.pdfUrl} download={selectedCv.downloadName} className="btn-primary btn-sm">
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
