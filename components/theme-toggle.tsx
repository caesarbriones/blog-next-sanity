"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  root.style.colorScheme = theme;
  localStorage.setItem("theme", theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;

    const stored = localStorage.getItem("theme");
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    const initialTheme: Theme =
      stored === "dark" || stored === "light"
        ? stored
        : systemDark
          ? "dark"
          : "light";

    if (root.classList.contains("dark")) {
      setTheme("dark");
      root.style.colorScheme = "dark";
      return;
    }

    applyTheme(initialTheme);
    setTheme(initialTheme);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        applyTheme(next);
        setTheme(next);
      }}
      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm transition hover:bg-muted dark:border-white/15"
      aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      <span className="relative inline-flex h-4 w-8 items-center rounded-full bg-muted">
        <span
          className={`h-3 w-3 rounded-full bg-accent transition ${
            theme === "dark" ? "translate-x-4" : "translate-x-1"
          }`}
        />
      </span>
      <span className="flex items-center">
        <img src="/dark-svgrepo-com.svg" alt="Luna" className={`h-5 w-5 ${theme === "dark" ? "brightness-0 invert" : ""}`} />
      </span>
    </button>
  );
}
