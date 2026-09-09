"use client";

// components/brand-picker.tsx — alleen voor de demo
// Laat zien dat de hele shell aan drie knoppen hangt: --brand, --radius en
// de canvas-smaak. Slaat de keuze op in localStorage; layout.tsx leest die
// vóór de eerste paint terug. In een echt project gooi je dit bestand weg
// en zet je de waarden vast in globals.css.

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const BRAND_KEY = "cockpit-brand";

type Brand = { brand: string; radius: string; canvas: "brand" | "ink" };
const DEFAULTS: Brand = { brand: "#CA0216", radius: "0.875rem", canvas: "brand" };

const COLORS: { label: string; value: string }[] = [
  { label: "FC Twente-rood", value: "#CA0216" },
  { label: "Indigo", value: "#4F46E5" },
  { label: "Blauw", value: "#0021EF" },
  { label: "Groen", value: "#0F9D6E" },
  { label: "Oranje", value: "#F26522" },
  { label: "Paars", value: "#7C3AED" },
  { label: "Inkt", value: "#18272D" },
];

const listeners = new Set<() => void>();
function read(): Brand {
  try {
    const raw = localStorage.getItem(BRAND_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}
function apply(b: Brand) {
  const d = document.documentElement;
  d.style.setProperty("--brand", b.brand);
  d.style.setProperty("--radius", b.radius);
  if (b.canvas === "ink") d.setAttribute("data-canvas", "ink");
  else d.removeAttribute("data-canvas");
}
function write(next: Brand) {
  try {
    localStorage.setItem(BRAND_KEY, JSON.stringify(next));
  } catch {}
  apply(next);
  listeners.forEach((l) => l());
}
let cache: Brand | null = null;
function getSnapshot() {
  if (!cache) cache = read();
  return cache;
}
function subscribe(cb: () => void) {
  const l = () => {
    cache = read();
    cb();
  };
  listeners.add(l);
  return () => listeners.delete(l);
}

export function BrandPicker() {
  const value = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULTS);

  return (
    <div className="bg-card rounded-xl border border-border p-5 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-semibold text-sm">Probeer een ander merk</div>
          <div className="text-sm text-muted-foreground">
            Alles wat je ziet hangt aan drie waarden. De keuze blijft bewaard in deze browser.
          </div>
        </div>
        <button
          type="button"
          onClick={() => write(DEFAULTS)}
          className="text-xs font-medium text-muted-foreground hover:text-brand shrink-0"
        >
          Reset
        </button>
      </div>

      <div className="space-y-2">
        <div className="section-title">Brandkleur</div>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => write({ ...value, brand: c.value })}
              aria-pressed={value.brand === c.value}
              title={c.label}
              className={cn(
                "size-9 rounded-full border-2 transition-transform hover:scale-105",
                value.brand === c.value ? "border-foreground scale-105" : "border-transparent",
              )}
              style={{ background: c.value }}
            />
          ))}
          <label className="inline-flex items-center gap-2 text-xs text-muted-foreground pl-2">
            <input
              type="color"
              value={value.brand}
              onChange={(e) => write({ ...value, brand: e.target.value })}
              className="size-9 rounded-full border border-border bg-transparent p-0 cursor-pointer"
              aria-label="Eigen kleur"
            />
            eigen kleur
          </label>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <div className="section-title">Canvas</div>
          <Segmented
            value={value.canvas}
            onChange={(v) => write({ ...value, canvas: v as Brand["canvas"] })}
            options={[
              { value: "brand", label: "Brandkleur" },
              { value: "ink", label: "Donkere inkt" },
            ]}
          />
        </div>
        <div className="space-y-2">
          <div className="section-title">Radius</div>
          <Segmented
            value={value.radius}
            onChange={(v) => write({ ...value, radius: v })}
            options={[
              { value: "0.875rem", label: "Rond" },
              { value: "0.5rem", label: "Strak" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

function Segmented({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={cn(
            "h-8 px-3 rounded-md text-sm font-medium transition-colors",
            value === o.value ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
