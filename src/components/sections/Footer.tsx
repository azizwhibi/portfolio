import { ArrowUp, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { portfolioData } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="section-tag">Aziz Ouhibi</p>
            <p className="footer-big mt-6">
              Let&rsquo;s work
              <span className="serif-accent">together.</span>
            </p>
          </div>

          <div className="footer-cta">
            <p className="footer-cta-text">
              Open to full-time Agentic AI, AIOps and software quality engineering roles — or a
              conversation about building reliable AI systems.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href={`mailto:${portfolioData.email}`} className="btn-primary">
                Email me
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#home" className="badge-spin" aria-label="Back to top">
                <svg className="badge-ring" viewBox="0 0 100 100" aria-hidden="true">
                  <defs>
                    <path
                      id="footer-badge-circle"
                      d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      fill="none"
                    />
                  </defs>
                  <text>
                    <textPath href="#footer-badge-circle" startOffset="0">
                      Back to top · Say hello ·
                    </textPath>
                  </text>
                </svg>
                <span className="badge-center" aria-hidden="true">
                  <ArrowUp className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
          </span>
          <div className="footer-bottom-links">
            <a href={`mailto:${portfolioData.email}`} className="inline-flex items-center gap-1.5">
              Email
            </a>
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <GithubIcon className="w-3 h-3" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <LinkedinIcon className="w-3 h-3" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
