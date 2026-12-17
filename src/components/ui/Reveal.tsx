"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  mask?: boolean;
  id?: string;
}

export function Reveal({ children, as: Tag = "div", className, delay = 0, mask = false, id }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }
    const isTallGrid = node.classList.contains("ptable");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      isTallGrid
        ? { threshold: 0, rootMargin: "0px 0px -4% 0px" }
        : { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style = { "--i": delay } as CSSProperties;
  const Component = Tag as ElementType;

  if (mask) {
    return (
      <Component ref={ref as Ref<HTMLElement>} id={id} className={cn("rv-mask", inView && "is-in", className)} style={style}>
        <span>{children}</span>
      </Component>
    );
  }

  return (
    <Component ref={ref as Ref<HTMLElement>} id={id} className={cn("rv", inView && "is-in", className)} style={style}>
      {children}
    </Component>
  );
}
