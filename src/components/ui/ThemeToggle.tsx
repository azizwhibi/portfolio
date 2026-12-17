"use client";

import { useCallback, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className }: { className?: string }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    sync();
    window.addEventListener("themechange", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("themechange", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.add("theme-switching");
    root.classList.toggle("dark", next);
    root.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage unavailable — theme still applies for this session.
    }
    setIsDark(next);
    window.dispatchEvent(new Event("themechange"));
    window.setTimeout(() => root.classList.remove("theme-switching"), 500);
  }, []);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={className ? `theme-switch ${isDark ? "is-dark" : ""} ${className}` : `theme-switch ${isDark ? "is-dark" : ""}`}
      onClick={toggle}
    >
      <span className="theme-switch-knob" aria-hidden="true">
        <Sun className={`theme-icon w-4 h-4 ${isDark ? "is-off" : ""}`} />
        <Moon className={`theme-icon w-4 h-4 ${isDark ? "" : "is-off"}`} />
      </span>
      <span className="theme-switch-label" aria-hidden="true">
        {isDark ? "Dark" : "Light"}
      </span>
    </button>
  );
}
