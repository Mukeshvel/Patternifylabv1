"use client";

import { useEffect, useSyncExternalStore } from "react";
import { darkStartHour, lightStartHour, themeStorageKey } from "@/lib/theme";

const options = [
  { mode: "light", label: "Light" },
  { mode: "dark", label: "Dark" },
  { mode: "auto", label: "Day & Night" }
] as const;

type ThemeMode = (typeof options)[number]["mode"];
let sessionMode: ThemeMode | undefined;
const themeChangeEvent = "patternify-theme-change";

function getMode(): ThemeMode {
  if (sessionMode) return sessionMode;
  try {
    const saved = localStorage.getItem(themeStorageKey);
    if (saved === "dark" || saved === "auto") return saved;
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
  return "light";
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function getServerMode(): ThemeMode {
  return "light";
}

function selectMode(mode: ThemeMode) {
  try {
    localStorage.setItem(themeStorageKey, mode);
    sessionMode = undefined;
  } catch {
    sessionMode = mode;
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function ThemeControls() {
  const mode = useSyncExternalStore(subscribe, getMode, getServerMode);

  useEffect(() => {
    let timeout: number | undefined;

    function updateTheme() {
      window.clearTimeout(timeout);
      const selectedMode = getMode();
      const now = new Date();
      const hour = now.getHours();
      const isNight = hour < lightStartHour || hour >= darkStartHour;
      document.documentElement.dataset.theme =
        selectedMode === "dark" || (selectedMode === "auto" && isNight) ? "dark" : "light";

      if (selectedMode !== "auto") return;
      const next = new Date(now);
      if (hour >= darkStartHour) next.setDate(next.getDate() + 1);
      next.setHours(isNight ? lightStartHour : darkStartHour, 0, 0, 0);
      // Recheck periodically in case the device clock or time zone changes.
      timeout = window.setTimeout(updateTheme, Math.min(next.getTime() - now.getTime(), 60_000));
    }

    updateTheme();
    window.addEventListener("focus", updateTheme);
    document.addEventListener("visibilitychange", updateTheme);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("focus", updateTheme);
      document.removeEventListener("visibilitychange", updateTheme);
    };
  }, [mode]);

  return (
    <div className="themeControls" role="group" aria-label="Color theme">
      {options.map(({ mode: option, label }) => (
        <button key={option} type="button" aria-pressed={mode === option} onClick={() => selectMode(option)}>
          {label}
        </button>
      ))}
    </div>
  );
}
