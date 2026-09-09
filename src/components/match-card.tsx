// components/match-card.tsx — demo-kaart voor de FC Twente-context
// Volgende thuiswedstrijd + mini-stand. Alle cijfers zijn fictief.

import { Calendar, MapPin } from "lucide-react";
import { MATCH, STANDINGS } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";

export function MatchCard() {
  const pct = Math.round((MATCH.sold / MATCH.capacity) * 100);
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div className="section-title">Volgende thuiswedstrijd</div>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            fictief
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="truncate text-2xl font-bold tracking-tight">
              {MATCH.home} <span className="text-muted-foreground/60">–</span> {MATCH.away}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5" /> {MATCH.when}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" /> {MATCH.venue}
              </span>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-2xl font-bold tabular-nums tracking-tight text-brand">{pct}%</div>
            <div className="text-[11px] text-muted-foreground">verkocht</div>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-muted-foreground">
          <span>{MATCH.sold.toLocaleString("nl-NL")} kaarten</span>
          <span>capaciteit {MATCH.capacity.toLocaleString("nl-NL")}</span>
        </div>
      </div>

      <div className="border-t border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-2 text-left font-medium">Stand</th>
              <th className="px-2 py-2 text-right font-medium">W</th>
              <th className="px-2 py-2 text-right font-medium">DS</th>
              <th className="px-5 py-2 text-right font-medium">Pt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {STANDINGS.map((row, i) => {
              const us = row.club === MATCH.home;
              return (
                <tr key={row.club} className={cn("row-hover", us && "font-semibold")}>
                  <td className="px-5 py-2">
                    <span className="mr-2 inline-block w-4 text-right tabular-nums text-muted-foreground">{i + 1}</span>
                    <span className={cn(us && "text-brand")}>{row.club}</span>
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums">{row.played}</td>
                  <td className="px-2 py-2 text-right tabular-nums text-muted-foreground">
                    {row.gd > 0 ? `+${row.gd}` : row.gd}
                  </td>
                  <td className="px-5 py-2 text-right tabular-nums">{row.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
