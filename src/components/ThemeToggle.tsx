"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light" | null>(null);
  useEffect(() => { setTheme((document.documentElement.dataset.theme as "dark" | "light") || "dark"); }, []);
  const flip = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next; localStorage.setItem("theme", next); setTheme(next);
  };
  return (
    <button onClick={flip} aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"} className="tech flex h-10 w-10 items-center justify-center border border-silver/30 transition-colors hover:border-accent hover:text-accent">
      {theme === "light" ? "☾" : "☀"}
    </button>
  );
}
