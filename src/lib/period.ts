// lib/period.ts — periodes voor de filterbalk
// Datums zijn YYYY-MM-DD en tellen inclusief. "Vandaag" volgt TIME_ZONE, zodat
// iedereen in het team dezelfde dag ziet, waar hij ook zit.

export const TIME_ZONE = "Europe/Amsterdam"; // VERVANG indien nodig

export type Period = { from: string; to: string };

export const PERIODS = [
  { value: "today", label: "Vandaag" },
  { value: "7d", label: "Laatste 7 dagen" },
  { value: "30d", label: "Laatste 30 dagen" },
  { value: "90d", label: "Laatste 90 dagen" },
  { value: "month", label: "Deze maand" },
  { value: "last-month", label: "Vorige maand" },
  { value: "year", label: "Dit jaar" },
] as const;
export type PeriodPreset = (typeof PERIODS)[number]["value"];

export const isPreset = (v: string | null): v is PeriodPreset => PERIODS.some((p) => p.value === v);

export function today(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function shiftDays(day: string, n: number): string {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function presetPeriod(preset: PeriodPreset, now = new Date()): Period {
  const to = today(now);
  const monthStart = `${to.slice(0, 7)}-01`;
  switch (preset) {
    case "today":
      return { from: to, to };
    case "7d":
      return { from: shiftDays(to, -6), to };
    case "30d":
      return { from: shiftDays(to, -29), to };
    case "90d":
      return { from: shiftDays(to, -89), to };
    case "month":
      return { from: monthStart, to };
    case "last-month": {
      const end = shiftDays(monthStart, -1);
      return { from: `${end.slice(0, 7)}-01`, to: end };
    }
    case "year":
      return { from: `${to.slice(0, 4)}-01-01`, to };
  }
}

export function isDay(v: string | null): v is string {
  if (!v || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

export const inPeriod = (day: string, p: Period) => day >= p.from && day <= p.to;
