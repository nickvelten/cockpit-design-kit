"use client";

// components/filter-bar.tsx — filters die in de URL leven
// Een link deelt daardoor precies dezelfde weergave, en de terugknop van een
// andere pagina brengt je terug met je filters. "Weergaven" bewaart een
// combinatie onder een naam (per browser; koppel aan je database om te delen).
//
// De hook leest useSearchParams: zet de component in een <Suspense>.
//
//   <FilterBar>
//     <SearchFilter placeholder="Zoek op klant…" />
//     <PeriodFilter />
//     <SelectFilter param="kanaal" label="Kanaal" options={[…]} />
//   </FilterBar>

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Bookmark, CalendarRange, Check, ChevronDown, Search, Trash2, X } from "lucide-react";
import { isDay, isPreset, PERIODS, presetPeriod, type Period, type PeriodPreset } from "@/lib/period";
import { parseStored, useStored } from "@/lib/stored";
import { cn } from "@/lib/utils";

const control = "h-9 rounded-lg border border-border bg-card px-3 text-sm font-medium transition-colors hover:bg-muted/60";

export function useFilters() {
  const params = useSearchParams();
  const pathname = usePathname();

  function go(query: string) {
    // Next houdt useSearchParams gelijk met replaceState; geen server-ronde nodig.
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  }
  function set(patch: Record<string, string | null>) {
    // Lees de actuele URL: twee wijzigingen kort na elkaar overschrijven elkaar dan niet.
    const next = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    go(next.toString());
  }
  return { get: (key: string) => params.get(key), query: params.toString(), set, go };
}

/** Gekozen periode uit ?periode= of, bij een eigen bereik, ?van= en ?tot=. */
export function usePeriod(fallback: PeriodPreset = "30d"): { preset: PeriodPreset | "custom"; period: Period } {
  const { get } = useFilters();
  const raw = get("periode");
  const from = get("van");
  const to = get("tot");
  if (raw === "custom" && isDay(from) && isDay(to)) {
    return { preset: "custom", period: from <= to ? { from, to } : { from: to, to: from } };
  }
  const preset = isPreset(raw) ? raw : fallback;
  return { preset, period: presetPeriod(preset) };
}

export function FilterBar({
  children,
  views = true,
  keep = ["tab"],
  className,
}: {
  children: React.ReactNode;
  /** Opgeslagen weergaven rechts in de balk. */
  views?: boolean;
  /** Parameters die "Wis filters" laat staan. */
  keep?: string[];
  className?: string;
}) {
  const { query, go } = useFilters();
  const all = new URLSearchParams(query);
  const kept = new URLSearchParams([...all].filter(([k]) => keep.includes(k)));
  const dirty = all.size > kept.size;

  return (
    <div role="group" aria-label="Filters" className={cn("flex flex-wrap items-center gap-2", className)}>
      {children}
      {dirty && (
        <button
          type="button"
          onClick={() => go(kept.toString())}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="size-3.5" />
          Wis filters
        </button>
      )}
      {views && <SavedViews />}
    </div>
  );
}

export function SearchFilter({ param = "q", placeholder = "Zoeken…" }: { param?: string; placeholder?: string }) {
  const { get, set } = useFilters();
  const ref = useRef<HTMLInputElement>(null);
  const value = get(param) ?? "";

  // Ongecontroleerd, zodat snel typen niet wacht op de URL. Verandert de URL
  // van buitenaf (wis filters, weergave), dan loopt het veld mee.
  useEffect(() => {
    const el = ref.current;
    if (el && el !== document.activeElement) el.value = value;
  }, [value]);

  return (
    <div className="relative w-full sm:w-64">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        ref={ref}
        type="search"
        defaultValue={value}
        onChange={(e) => set({ [param]: e.target.value.trim() || null })}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground"
      />
    </div>
  );
}

export function SelectFilter({
  param,
  label,
  options,
}: {
  param: string;
  label: string;
  options: { value: string; label: string }[];
}) {
  const { get, set } = useFilters();
  const value = get(param) ?? "";
  return (
    <select
      aria-label={label}
      value={options.some((o) => o.value === value) ? value : ""}
      onChange={(e) => set({ [param]: e.target.value || null })}
      className={cn(control, value && "border-brand/40 bg-brand-tint text-brand hover:bg-brand-tint")}
    >
      <option value="">{label}: alle</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function PeriodFilter({ fallback = "30d" }: { fallback?: PeriodPreset }) {
  const { set } = useFilters();
  const { preset, period } = usePeriod(fallback);

  function choose(v: string) {
    if (v === "custom") set({ periode: "custom", van: period.from, tot: period.to });
    else set({ periode: v === fallback ? null : v, van: null, tot: null });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative">
        <CalendarRange className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <select aria-label="Periode" value={preset} onChange={(e) => choose(e.target.value)} className={cn(control, "pl-9")}>
          {PERIODS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
          <option value="custom">Eigen periode</option>
        </select>
      </div>
      {preset === "custom" && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <input type="date" aria-label="Van" value={period.from} max={period.to} onChange={(e) => e.target.value && set({ van: e.target.value })} className={cn(control, "text-foreground")} />
          t/m
          <input type="date" aria-label="Tot en met" value={period.to} min={period.from} onChange={(e) => e.target.value && set({ tot: e.target.value })} className={cn(control, "text-foreground")} />
        </div>
      )}
    </div>
  );
}

type View = { name: string; query: string };
const isViews = (v: unknown): v is View[] =>
  Array.isArray(v) && v.every((x) => typeof x?.name === "string" && typeof x?.query === "string");
const sorted = (q: string) => {
  const p = new URLSearchParams(q);
  p.sort();
  return p.toString();
};

function SavedViews() {
  const pathname = usePathname();
  const { query, go } = useFilters();
  const [raw, store] = useStored(`cockpit-views:${pathname}`);
  const views = parseStored(raw, isViews, []);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !rootRef.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = String(new FormData(form).get("name") ?? "").trim();
    if (!name) return;
    // Zelfde naam = overschrijven.
    store(JSON.stringify([...views.filter((v) => v.name !== name), { name, query }]));
    form.reset();
  }

  return (
    <div ref={rootRef} className="relative sm:ml-auto">
      <button ref={buttonRef} type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={cn(control, "inline-flex items-center gap-2")}>
        <Bookmark className="size-4 text-muted-foreground" />
        Weergaven
        <ChevronDown className="size-3.5 text-muted-foreground" />
      </button>
      {open && (
        <div className="absolute left-0 z-40 mt-2 w-72 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg animate-in fade-in zoom-in-95 duration-100 sm:left-auto sm:right-0">
          {views.length === 0 && <p className="px-2.5 py-3 text-sm text-muted-foreground">Nog geen weergaven. Zet je filters goed en geef ze een naam.</p>}
          <ul>
            {views.map((v) => (
              <li key={v.name} className="flex items-center rounded-lg hover:bg-muted">
                <button
                  type="button"
                  onClick={() => {
                    go(v.query);
                    setOpen(false);
                  }}
                  className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2 text-left text-sm"
                >
                  <span className="truncate">{v.name}</span>
                  {sorted(v.query) === sorted(query) && <Check className="size-4 shrink-0 text-brand" aria-label="Actief" />}
                </button>
                <button
                  type="button"
                  aria-label={`Verwijder weergave ${v.name}`}
                  onClick={() => store(JSON.stringify(views.filter((x) => x.name !== v.name)))}
                  className="mr-1 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <form onSubmit={save} className="mt-1 flex gap-2 border-t border-border p-2">
            <input name="name" maxLength={40} aria-label="Naam van de weergave" placeholder="Naam" className="h-9 min-w-0 flex-1 rounded-lg border border-border bg-card px-3 text-sm" />
            <button type="submit" className="h-9 rounded-lg bg-brand px-3 text-sm font-medium text-white hover:opacity-90">
              Bewaar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
