"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { FileText, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { portfolioData } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "aiops", label: "AIOps" },
  { id: "contact", label: "Contact" },
];

function openCv(id: "fr" | "en") {
  window.dispatchEvent(new CustomEvent<string>("open-cv", { detail: id }));
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [indicator, setIndicator] = useState<{ x: number; width: number } | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const closeMenu = useCallback(() => setIsOpen(false), []);

  // Scroll progress, glass state, and clearing active state back in the hero.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > 40);
      const about = document.getElementById("about");
      if (about && window.scrollY < about.offsetTop - window.innerHeight * 0.45) {
        setActiveId("");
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

  // Track the section crossing the reading band.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Slide the ink pill indicator under the active link.
  useEffect(() => {
    const measure = () => {
      const pill = pillRef.current;
      const link = activeId ? linkRefs.current[activeId] : null;
      if (!pill || !link || link.offsetWidth === 0) {
        setIndicator(null);
        return;
      }
      setIndicator({ x: link.offsetLeft, width: link.offsetWidth });
    };

    let cancelled = false;
    const raf = requestAnimationFrame(measure);
    if (typeof document !== "undefined" && document.fonts) {
      void document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [activeId]);

  // Lock page scroll and support Escape while the mobile overlay is open.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div ref={progressRef} className="nav-progress" aria-hidden="true" />

      <nav className="site-nav" aria-label="Primary">
        <div className="wrap nav-bar">
          <a href="#home" className="nav-home" aria-label="Aziz Ouhibi — back to top">
            <span className="nav-mark" aria-hidden="true">
              AO
            </span>
            <span className="nav-name">Aziz Ouhibi</span>
          </a>

          <div ref={pillRef} className={cn("nav-pill", scrolled && "is-glass")}>
            <span
              className={cn("nav-indicator", indicator && "is-ready")}
              style={indicator ? { width: indicator.width, transform: `translateX(${indicator.x}px)` } : undefined}
              aria-hidden="true"
            />
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                className={cn("nav-link", activeId === link.id && "is-active")}
                aria-current={activeId === link.id ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            <button type="button" className="btn-primary btn-sm nav-cv" onClick={() => openCv("en")}>
              <FileText className="w-3.5 h-3.5" />
              CV EN
            </button>
            <button type="button" className="btn-secondary btn-sm nav-cv" onClick={() => openCv("fr")}>
              CV FR
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn("nav-overlay", isOpen && "is-open")}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isOpen}
      >
        <div className="wrap nav-overlay-top">
          <a href="#home" className="nav-home" onClick={closeMenu}>
            <span className="nav-mark" aria-hidden="true">
              AO
            </span>
            <span className="nav-name">Aziz Ouhibi</span>
          </a>
          <button type="button" className="menu-btn" aria-label="Close navigation menu" onClick={closeMenu}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="wrap nav-overlay-links">
          {navLinks.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="big"
              style={{ "--i": index } as CSSProperties}
              onClick={closeMenu}
            >
              <span className="overlay-num">{String(index + 1).padStart(2, "0")}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>

        <div className="wrap nav-overlay-foot">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => {
                openCv("en");
                closeMenu();
              }}
            >
              <FileText className="w-3.5 h-3.5" />
              CV EN
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => {
                openCv("fr");
                closeMenu();
              }}
            >
              <FileText className="w-3.5 h-3.5" />
              CV FR
            </button>
          </div>
          <div className="flex items-center gap-2">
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
            <ThemeToggle />
          </div>
        </div>
      </div>
    </>
  );
}
