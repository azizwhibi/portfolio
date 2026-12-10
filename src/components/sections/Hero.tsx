"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, FileText, X, Download, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { BlurFade } from "@/components/ui/blur-fade";
import { portfolioData, CvItem } from "@/lib/portfolio-data";
import Image from "next/image";

export function Hero() {
  const [selectedCv, setSelectedCv] = useState<CvItem | null>(null);

  useEffect(() => {
    if (!selectedCv) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCv(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCv]);

  return (
    <>
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/[0.03] to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="space-y-8">
              <BlurFade delay={0.1} inView>
                <motion.div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-sm font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  Available for opportunities
                </motion.div>
              </BlurFade>

              <BlurFade delay={0.2} inView>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                  {portfolioData.name}
                </h1>
              </BlurFade>

              {/* Title removed - no longer needed */}

              <BlurFade delay={0.35} inView>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                  {portfolioData.location}
                </div>
              </BlurFade>

              <BlurFade delay={0.4} inView>
                <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                  {portfolioData.hero.description}
                </p>
              </BlurFade>

              <BlurFade delay={0.45} inView>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/25 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black"
                  >
                    {portfolioData.hero.ctaPrimary}
                  </a>
                  {portfolioData.cvs.map((cv) => (
                    <button
                      key={cv.id}
                      type="button"
                      onClick={() => setSelectedCv(cv)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600/10 hover:bg-blue-600/20 text-blue-300 hover:text-white font-semibold rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black"
                    >
                      <FileText className="w-4 h-4 text-blue-400" />
                      {cv.label}
                    </button>
                  ))}
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black"
                  >
                    {portfolioData.hero.ctaSecondary}
                  </a>
                </div>
              </BlurFade>

              <BlurFade delay={0.5} inView>
                <div className="flex gap-3">
                  <a
                    href={portfolioData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/5 focus:outline-none focus:ring-1 focus:ring-blue-400"
                    aria-label="Visit Aziz's GitHub"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={portfolioData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/5 focus:outline-none focus:ring-1 focus:ring-blue-400"
                    aria-label="Visit Aziz's LinkedIn"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a
                    href={`mailto:${portfolioData.email}`}
                    className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/5 focus:outline-none focus:ring-1 focus:ring-blue-400"
                    aria-label="Email Aziz"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </BlurFade>
            </div>

            {/* Right visual with profile image */}
            <BlurFade delay={0.3} inView>
              <div className="relative hidden lg:block">
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-blue-600/20 via-gray-900 to-gray-900 shadow-2xl shadow-blue-600/10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.1)_0,_transparent_70%)]" />
                  {/* Skill badges above the image */}
                  <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap gap-1.5 justify-center">
                    <span className="px-2.5 py-1 bg-blue-600/90 text-white text-xs font-semibold rounded-full backdrop-blur-sm shadow-lg">Agentic AI</span>
                    <span className="px-2.5 py-1 bg-blue-600/90 text-white text-xs font-semibold rounded-full backdrop-blur-sm shadow-lg">AIOps</span>
                    <span className="px-2.5 py-1 bg-blue-600/90 text-white text-xs font-semibold rounded-full backdrop-blur-sm shadow-lg">AI Quality</span>
                  </div>
                  <Image
                    src="/aziz.png"
                    alt="Aziz Ouhibi - Agentic AI & Software Quality Engineer"
                    width={500}
                    height={500}
                    className="relative z-10 object-cover w-full h-full"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    style={{ objectPosition: "center" }}
                  />
                  {/* Animated grid overlay */}
                  <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
                    backgroundImage: `linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                  }} />
                  {/* Gradient border effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/20 to-transparent pointer-events-none" />
                </div>
                {/* Removed name and title overlays */}
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* CV Image Preview Modal */}
      <AnimatePresence>
        {selectedCv && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCv.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCv(null)}
          >
            <motion.div
              className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-zinc-950/95"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.02]">
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-white truncate">
                    {selectedCv.title}
                  </h3>
                  <p className="text-xs text-blue-400 mt-0.5">{selectedCv.subtitle}</p>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  <div className="inline-flex rounded-lg bg-white/5 p-0.5 border border-white/10">
                    {portfolioData.cvs.map((cv) => {
                      const isActive = cv.id === selectedCv.id;
                      return (
                        <button
                          key={cv.id}
                          type="button"
                          onClick={() => setSelectedCv(cv)}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            isActive
                              ? "bg-blue-600 text-white"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {cv.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCv(null)}
                    aria-label="Close CV modal"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* CV image display */}
              <div className="flex-1 overflow-auto bg-zinc-900/70 p-3 sm:p-5 flex items-start justify-center">
                <Image
                  src={selectedCv.image}
                  alt={selectedCv.title}
                  width={1700}
                  height={2200}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="w-auto max-w-full max-h-[72vh] h-auto rounded-lg shadow-xl object-contain bg-white"
                  priority
                />
              </div>

              {/* Footer bar with PDF actions */}
              <div className="flex flex-wrap items-center justify-end gap-2.5 px-5 sm:px-6 py-3 border-t border-white/10 bg-white/[0.02]">
                <a
                  href={selectedCv.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={selectedCv.pdfUrl}
                  download={selectedCv.downloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
