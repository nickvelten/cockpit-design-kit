"use client";

// components/brand-picker.tsx — alleen voor de demo
// Laat zien dat de hele shell aan drie knoppen hangt: --brand, --radius en
// de canvas-smaak, plus twee presets die laten zien hoe ver de stijl kan
// buigen (BOXR en Homan). Slaat de keuze op in localStorage; layout.tsx
// leest die vóór de eerste paint terug. In een echt project gooi je dit
// bestand weg en zet je de waarden vast in globals.css.

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { Segmented } from "./tabs";

const BRAND_KEY = "cockpit-brand";

type Preset = "" | "homan";
type Brand = { brand: string; radius: string; canvas: "brand" | "ink"; preset: Preset };
const DEFAULTS: Brand = { brand: "#CA0216", radius: "0.875rem", canvas: "brand", preset: "" };

const PRESETS: { key: string; label: string; hint: string; value: Brand }[] = [
  { key: "twente", label: "FC Twente", hint: "Rood canvas, ronde hoeken, italic koppen", value: DEFAULTS },
  { key: "boxr", label: "BOXR", hint: "Blauw canvas, ronde hoeken, italic koppen", value: { brand: "#0021EF", radius: "0.875rem", canvas: "brand", preset: "" } },
  { key: "homan", label: "Homan", hint: "Inkt-canvas, warme neutralen, strakke hoeken, rustige koppen", value: { brand: "#E21821", radius: "0.5rem", canvas: "ink", preset: "homan" } },
];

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
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {}
  // Geen opgeslagen keuze: lees wat het bootstrap-script in layout.tsx op
  // <html> heeft gezet (bijv. via ?preset=homan), zodat de picker klopt.
  const d = document.documentElement;
  return {
    brand: d.style.getPropertyValue("--brand").trim() || DEFAULTS.brand,
    radius: d.style.getPropertyValue("--radius").trim() || DEFAULTS.radius,
    canvas: d.getAttribute("data-canvas") === "ink" ? "ink" : "brand",
    preset: d.getAttribute("data-preset") === "homan" ? "homan" : "",
  };
}
function apply(b: Brand) {
  const d = document.documentElement;
  d.style.setProperty("--brand", b.brand);
  d.style.setProperty("--radius", b.radius);
  if (b.canvas === "ink") d.setAttribute("data-canvas", "ink");
  else d.removeAttribute("data-canvas");
  if (b.preset) d.setAttribute("data-preset", b.preset);
  else d.removeAttribute("data-preset");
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

const same = (a: Brand, b: Brand) =>
  a.brand.toLowerCase() === b.brand.toLowerCase() && a.radius === b.radius && a.canvas === b.canvas && a.preset === b.preset;

export function BrandPicker() {
  const value = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULTS);

  return (
    <div className="space-y-5 rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="section-title">Probeer een ander merk</div>
          <div className="text-sm text-muted-foreground">
            Alles wat je ziet hangt aan drie waarden. De keuze blijft bewaard in deze browser.
          </div>
        </div>
        <button type="button" onClick={() => write(DEFAULTS)} className="shrink-0 text-xs font-medium text-muted-foreground hover:text-brand">
          Reset
        </button>
      </div>

      <div className="space-y-2">
        <div className="eyebrow">Presets</div>
        <div className="grid gap-2 sm:grid-cols-3">
          {PRESETS.map((p) => {
            const active = same(value, p.value);
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => write(p.value)}
                aria-pressed={active}
                className={cn(
                  "flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors",
                  active ? "border-brand bg-brand-tint" : "border-border hover:bg-muted",
                )}
              >
                <span
                  className="size-8 shrink-0 rounded-md"
                  style={{ background: p.value.canvas === "ink" ? "#18272d" : p.value.brand, borderRadius: p.value.radius === "0.5rem" ? 6 : 10 }}
                />
                <span className="min-w-0">
                  <span className={cn("block text-sm font-semibold", active && "text-brand")}>{p.label}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">{p.hint}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <div className="eyebrow">Brandkleur</div>
        <div className="flex flex-wrap items-center gap-2">
          {COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => write({ ...value, brand: c.value })}
              aria-pressed={value.brand.toLowerCase() === c.value.toLowerCase()}
              title={c.label}
              className={cn(
                "size-9 rounded-full border-2 transition-transform hover:scale-105",
                value.brand.toLowerCase() === c.value.toLowerCase() ? "scale-105 border-foreground" : "border-transparent",
              )}
              style={{ background: c.value }}
            />
          ))}
          <label className="inline-flex items-center gap-2 pl-2 text-xs text-muted-foreground">
            <input
              type="color"
              value={value.brand}
              onChange={(e) => write({ ...value, brand: e.target.value })}
              className="size-9 cursor-pointer rounded-full border border-border bg-transparent p-0"
              aria-label="Eigen kleur"
            />
            eigen kleur
          </label>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <div className="eyebrow">Canvas</div>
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
          <div className="eyebrow">Radius</div>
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
