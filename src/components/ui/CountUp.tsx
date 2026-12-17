"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: number;
  pad?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({ value, pad = 1, suffix = "", prefix = "", duration = 1600, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(id);
    }

    let raf = 0;
    let startedAt = 0;
    let started = false;

    const run = (ts: number) => {
      if (!startedAt) startedAt = ts;
      const progress = Math.min(1, (ts - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(run);
    };

    if (typeof IntersectionObserver === "undefined") {
      started = true;
      raf = requestAnimationFrame(run);
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (started) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          started = true;
          observer.disconnect();
          raf = requestAnimationFrame(run);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  const text = `${prefix}${String(Math.round(display)).padStart(pad, "0")}${suffix}`;

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      {text}
    </span>
  );
}
