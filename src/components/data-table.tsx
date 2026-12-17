"use client";

// components/data-table.tsx — sorteerbare tabel, kaarten op mobiel
// Koppen met een `sort` zijn klikbaar (getallen beginnen bij hoog, tekst bij
// A). Onder 640px wordt elke rij een kaart: de eerste kolom is de kop, de
// kolommen met `detail` klappen uit.

import { useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown } from "lucide-react";
import { SkeletonTable } from "./skeleton";
import { cn } from "@/lib/utils";

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  /** Waarde om op te sorteren; weglaten = niet sorteerbaar. null komt altijd onderaan. */
  sort?: (row: T) => string | number | null;
  /** Getal: rechts uitgelijnd en tabulair. */
  numeric?: boolean;
  /** Bijzaak: op mobiel pas zichtbaar na uitklappen. */
  detail?: boolean;
  className?: string;
};
type Sort = { key: string; dir: "asc" | "desc" };

const MOBILE = "(max-width: 639.98px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(MOBILE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function sortRows<T>(rows: T[], columns: Column<T>[], sort?: Sort): T[] {
  const value = columns.find((c) => c.key === sort?.key)?.sort;
  if (!sort || !value) return rows;
  const sign = sort.dir === "asc" ? 1 : -1;
  return [...rows].sort((ra, rb) => {
    const a = value(ra);
    const b = value(rb);
    if (a === null || b === null) return a === b ? 0 : a === null ? 1 : -1;
    if (typeof a === "number" && typeof b === "number") return (a - b) * sign;
    return String(a).localeCompare(String(b), "nl", { numeric: true }) * sign;
  });
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  label,
  defaultSort,
  loading = false,
  empty,
}: {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Naam van de tabel voor schermlezers. */
  label: string;
  defaultSort?: Sort;
  loading?: boolean;
  /** Wat je ziet zonder rijen, meestal een <EmptyState>. */
  empty: React.ReactNode;
}) {
  const [sort, setSort] = useState(defaultSort);
  const mobile = useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE).matches, () => false);

  if (loading) return <SkeletonTable />;
  if (rows.length === 0) return <>{empty}</>;

  const data = sortRows(rows, columns, sort);
  if (mobile) return <Cards columns={columns} rows={data} rowKey={rowKey} label={label} sort={sort} onSort={setSort} />;

  function toggle(c: Column<T>) {
    setSort((s) => (s?.key === c.key ? { key: c.key, dir: s.dir === "asc" ? "desc" : "asc" } : { key: c.key, dir: c.numeric ? "desc" : "asc" }));
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table aria-label={label} className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
              {columns.map((c) => {
                const dir = sort?.key === c.key ? sort.dir : undefined;
                const Icon = dir === "asc" ? ArrowUp : dir === "desc" ? ArrowDown : ArrowUpDown;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={dir && (dir === "asc" ? "ascending" : "descending")}
                    className={cn("whitespace-nowrap px-5 py-3 font-medium", c.numeric ? "text-right" : "text-left", c.className)}
                  >
                    {c.sort ? (
                      <button
                        type="button"
                        onClick={() => toggle(c)}
                        className={cn("inline-flex items-center gap-1.5 uppercase tracking-wide hover:text-foreground", dir && "text-foreground", c.numeric && "flex-row-reverse")}
                      >
                        {c.header}
                        <Icon className={cn("size-3", !dir && "opacity-40")} aria-hidden="true" />
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((row) => (
              <tr key={rowKey(row)} className="row-hover">
                {columns.map((c) => (
                  <td key={c.key} className={cn("px-5 py-3", c.numeric && "text-right tabular-nums", c.className)}>
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Cards<T>({
  columns,
  rows,
  rowKey,
  label,
  sort,
  onSort,
}: {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  label: string;
  sort?: Sort;
  onSort: (s: Sort | undefined) => void;
}) {
  const [open, setOpen] = useState<string[]>([]);
  const [title, ...rest] = columns;
  const main = rest.filter((c) => !c.detail);
  const detail = rest.filter((c) => c.detail);

  const fields = (cols: Column<T>[], row: T) => (
    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
      {cols.map((c) => (
        <div key={c.key} className="min-w-0">
          <dt className="text-xs text-muted-foreground">{c.header}</dt>
          <dd className={cn("mt-0.5 text-sm", c.numeric && "tabular-nums")}>{c.cell(row)}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <div className="space-y-3">
      <select
        aria-label="Sorteren"
        value={sort ? `${sort.key}:${sort.dir}` : ""}
        onChange={(e) => {
          const [key, dir] = e.target.value.split(":");
          onSort(key ? { key, dir: dir as Sort["dir"] } : undefined);
        }}
        className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm font-medium"
      >
        <option value="">Standaardvolgorde</option>
        {columns
          .filter((c) => c.sort)
          .flatMap((c) => [
            <option key={`${c.key}-a`} value={`${c.key}:asc`}>{`${c.header} oplopend`}</option>,
            <option key={`${c.key}-d`} value={`${c.key}:desc`}>{`${c.header} aflopend`}</option>,
          ])}
      </select>
      <ul aria-label={label} className="space-y-3">
        {rows.map((row) => {
          const key = rowKey(row);
          const expanded = open.includes(key);
          return (
            <li key={key} className="rounded-xl border border-border bg-card p-4">
              <div className="text-sm font-semibold">{title.cell(row)}</div>
              {fields(main, row)}
              {expanded && fields(detail, row)}
              {detail.length > 0 && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen((o) => (expanded ? o.filter((k) => k !== key) : [...o, key]))}
                  className="-mb-2 mt-2 inline-flex h-10 items-center gap-1.5 text-sm font-medium text-muted-foreground"
                >
                  {expanded ? "Minder" : "Meer"}
                  <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} />
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
