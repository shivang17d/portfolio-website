"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./SocialIcons";

const THEME_EVENT = "portfolio-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): "dark" | "light" | "server" {
  return "server";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerSnapshot
  );

  const isDark = theme === "dark";
  const mounted = theme !== "server";

  const setTheme = (next: "light" | "dark") => {
    const nextDark = next === "dark";
    document.documentElement.classList.toggle("dark", nextDark);
    document.documentElement.style.colorScheme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", nextDark ? "#1d1d1d" : "#f6f6f6");
    }
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage restrictions (e.g. Safari private mode)
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className="relative z-20 inline-flex h-10 touch-manipulation select-none items-center gap-1 rounded-full border border-black/10 bg-white/85 p-1 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl dark:border-white/10 dark:bg-[#252525] dark:shadow-[0_8px_24px_-10px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={!mounted || !isDark}
        aria-label="Light mode"
        title="Light mode"
        className={`flex h-8 w-8 touch-manipulation items-center justify-center rounded-full transition-all duration-200 active:scale-90 [-webkit-tap-highlight-color:transparent] cursor-pointer ${
          !mounted || !isDark
            ? "bg-gradient-to-tr from-amber-400 to-yellow-300 text-white shadow-[0_4px_12px_-2px_rgba(245,158,11,0.6)]"
            : "text-amber-400/70 hover:text-amber-300"
        }`}
      >
        <SunIcon className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={mounted && isDark}
        aria-label="Dark mode"
        title="Dark mode"
        className={`flex h-8 w-8 touch-manipulation items-center justify-center rounded-full transition-all duration-200 active:scale-90 [-webkit-tap-highlight-color:transparent] cursor-pointer ${
          mounted && isDark
            ? "bg-gradient-to-tr from-indigo-500 to-sky-400 text-white shadow-[0_4px_12px_-2px_rgba(99,102,241,0.6)]"
            : "text-indigo-500/70 hover:text-indigo-600"
        }`}
      >
        <MoonIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
