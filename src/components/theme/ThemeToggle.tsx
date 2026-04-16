"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { ui } from "@/lib/tokens";
import { getStoredTheme, setTheme } from "./ThemeInit";

export function ThemeToggle({ className }: { className?: string }) {
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const t =
      getStoredTheme() ??
      (document.documentElement.getAttribute("data-theme") as "light" | "dark" | null) ??
      "light";
    setMode(t === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = mode === "light" ? "dark" : "light";
    setTheme(next);
    setMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex items-center gap-2 rounded-ds-sm border px-3 py-1.5 text-sm transition-colors",
        className,
      )}
      style={{
        backgroundColor: ui.bg.subtle,
        borderColor: ui.border.subtle,
        color: ui.text.primary,
      }}
      aria-label={mode === "light" ? "Switch to dark theme" : "Switch to light theme"}
    >
      <span className="font-medium">{mode === "light" ? "Dark" : "Light"}</span>
    </button>
  );
}
