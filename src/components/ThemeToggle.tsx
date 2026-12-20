"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const cur = document.documentElement.getAttribute("data-theme");
    if (cur === "light" || cur === "dark") setTheme(cur);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("fs25_theme", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light or dark theme"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-opacity hover:opacity-80"
      style={{
        backgroundColor: "var(--ap-surface)",
        borderColor: "var(--ap-border)",
        color: "var(--ap-text)",
      }}
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-[#f59e0b]" />
      ) : (
        <Moon className="h-4 w-4 text-[#15803d]" />
      )}
    </button>
  );
}
