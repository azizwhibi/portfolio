"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function LanyardCard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lanyardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let target = 0;
    let current = 0;
    let raf: number | null = null;

    const animate = () => {
      const el = lanyardRef.current;
      if (!el) {
        raf = null;
        return;
      }
      const diff = target - current;
      current += diff * 0.08;
      el.style.transform = `rotate(${current.toFixed(2)}deg)`;
      if (Math.abs(diff) > 0.05) {
        raf = requestAnimationFrame(animate);
      } else {
        current = target;
        el.style.transform = `rotate(${current.toFixed(2)}deg)`;
        raf = null;
      }
    };

    const kick = () => {
      if (raf === null) raf = requestAnimationFrame(animate);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width === 0) return;
      const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      target = Math.max(-1, Math.min(1, x)) * 7;
      kick();
    };
    const onLeave = () => {
      target = 0;
      kick();
    };

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  const flip = () => setFlipped((value) => !value);

  return (
    <div ref={wrapRef} className="lanyard-wrap">
      <div ref={lanyardRef} className="lanyard">
        <div className="lanyard-strap" aria-hidden="true">
          <div className="lanyard-strap-track">
            {Array.from({ length: 6 }).map((_, index) => (
              <span key={index}>Aziz Ouhibi · Agentic AI &amp; Software Quality Engineer ·</span>
            ))}
          </div>
        </div>
        <div className="lanyard-clip" aria-hidden="true" />

        <div
          className={cn("idcard-scene", flipped && "is-flipped")}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label="Aziz Ouhibi ID card — activate to flip"
          onClick={flip}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              flip();
            }
          }}
        >
          <div className="idcard">
            <div className="idcard-face idcard-front">
              <div className="idcard-slot" aria-hidden="true" />
              <div className="idcard-band">
                <span className="idcard-brand">AO</span>
                <span className="idcard-avail">
                  <span className="idcard-avail-dot" aria-hidden="true" />
                  Available
                </span>
              </div>
              <div className="idcard-front-body">
                <div className="idcard-photo">
                  <div className="idcard-photo-inner">
                    <Image src="/aziz.png" alt="Aziz Ouhibi" width={256} height={312} sizes="128px" />
                  </div>
                </div>
                <p className="idcard-name">Aziz Ouhibi</p>
                <p className="idcard-role">Agentic AI &amp; Software Quality Engineer</p>
                <p className="idcard-location">Ariana, Tunisia</p>
                <dl className="idcard-meta">
                  <div className="idcard-meta-row">
                    <dt>ID</dt>
                    <dd>AO-2026</dd>
                  </div>
                  <div className="idcard-meta-row">
                    <dt>Dept</dt>
                    <dd>Software Engineering</dd>
                  </div>
                  <div className="idcard-meta-row">
                    <dt>Class</dt>
                    <dd>ESPRIT &rsquo;26</dd>
                  </div>
                </dl>
                <div className="idcard-barcode" aria-hidden="true" />
                <p className="idcard-barcode-num" aria-hidden="true">
                  0 2 1 2 2 0 2 6 0 0 1
                </p>
              </div>
            </div>

            <div className="idcard-face idcard-back">
              <div className="idcard-slot" aria-hidden="true" />
              <div className="idcard-holo-row">
                <div className="idcard-holo" aria-hidden="true" />
                <p className="idcard-holo-text">
                  Ouhibi Aziz
                  <br />
                  Agentic AI · AIOps
                  <br />
                  Quality Engineering
                </p>
              </div>
              <dl className="idcard-back-list">
                <div className="idcard-back-row">
                  <dt>Email</dt>
                  <dd>{portfolioData.email}</dd>
                </div>
                <div className="idcard-back-row">
                  <dt>Phone</dt>
                  <dd>{portfolioData.phone}</dd>
                </div>
                <div className="idcard-back-row">
                  <dt>Languages</dt>
                  <dd>AR · FR · EN</dd>
                </div>
                <div className="idcard-back-row">
                  <dt>Location</dt>
                  <dd>{portfolioData.location}</dd>
                </div>
                <div className="idcard-back-row">
                  <dt>Focus</dt>
                  <dd>Reliable production AI systems</dd>
                </div>
              </dl>
              <div className="idcard-back-foot">
                <span>ESPRIT · Tunisia</span>
                <span className="idcard-back-pill">Open to work</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}