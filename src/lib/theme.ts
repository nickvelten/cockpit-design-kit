"use client";

// lib/theme.ts — thema Auto / Licht / Donker
// Eén bron voor de themaknop in de header én de instellingen. Het script in
// layout.tsx zet het thema vóór de eerste paint; hier de live-kant. "system"
// (Auto) beweegt direct mee als het apparaat van licht naar donker wisselt.

import { useEffect } from "react";
import { useStored } from "./stored";

export type Theme = "system" | "light" | "dark";
export const THEME_KEY = "cockpit-theme"; // zelfde sleutel als in layout.tsx

export const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "light", label: "Licht" },
  { value: "dark", label: "Donker" },
];

const toTheme = (raw: string | null): Theme => (raw === "light" || raw === "dark" ? raw : "system");

function apply(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

export function useTheme(): [Theme, (t: Theme) => void] {
  const [raw, store] = useStored(THEME_KEY);
  const set = (t: Theme) => {
    store(t);
    apply(t);
  };
  return [toTheme(raw), set];
}

/** Eén keer gemonteerd in de shell: volgt het apparaat en andere tabbladen. */
export function useThemeSync() {
  const [theme] = useTheme();
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onDevice = () => theme === "system" && apply(theme);
    const onStorage = (e: StorageEvent) => e.key === THEME_KEY && apply(toTheme(e.newValue));
    mq.addEventListener("change", onDevice);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onDevice);
      window.removeEventListener("storage", onStorage);
    };
  }, [theme]);
}
