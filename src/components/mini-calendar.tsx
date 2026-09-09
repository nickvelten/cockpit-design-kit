"use client";

// components/mini-calendar.tsx — maandkalender / datumkiezer
// Eén maand, maandag-eerst, vandaag omcirkeld, gekozen dag in brand.
// Voor een bereik: geef `range` mee. Geen library; tijdzone-onafhankelijk
// doordat alles op lokale datums werkt.

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const DAYS = ["ma", "di", "wo", "do", "vr", "za", "zo"];
const MONTHS = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export function MiniCalendar({
  value,
  onChange,
  range,
  className,
}: {
  value?: Date;
  onChange?: (d: Date) => void;
  /** Optioneel gemarkeerd bereik (bijv. de gekozen periode). */
  range?: { from: Date; to: Date };
  className?: string;
}) {
  const today = new Date();
  const [cursor, setCursor] = useState(() => new Date((value ?? today).getFullYear(), (value ?? today).getMonth(), 1));

  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // maandag = 0
  const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(cursor.getFullYear(), cursor.getMonth(), i + 1)),
  ];
  while (cells.length % 7) cells.push(null);

  const inRange = (d: Date) => range && d >= range.from && d <= range.to;

  return (
    <div className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-3", className)}>
      <div className="flex items-center justify-between px-1 pb-2">
        <button
          type="button"
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
          aria-label="Vorige maand"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
        </button>
        <div className="text-sm font-semibold capitalize">
          {MONTHS[cursor.getMonth()]} {cursor.getFullYear()}
        </div>
        <button
          type="button"
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
          aria-label="Volgende maand"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {DAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const selected = value && sameDay(d, value);
          const isToday = sameDay(d, today);
          const ranged = inRange(d);
          return (
            <button
              key={i}
              type="button"
              onClick={() => onChange?.(d)}
              className={cn(
                "mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm tabular-nums transition-colors",
                selected
                  ? "bg-brand font-semibold text-white"
                  : ranged
                    ? "bg-brand-tint text-brand"
                    : "text-foreground hover:bg-muted",
                isToday && !selected && "ring-1 ring-brand/60",
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
