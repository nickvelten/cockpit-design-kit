"use client";

// components/page-tabs.tsx — tabs die in de URL staan (?tab=…)
// Zelfde uiterlijk als <Tabs>, maar elke tab is een link: deelbaar, te openen
// in een nieuw tabblad en met de terugknop te doorlopen. Andere parameters
// (filters) blijven staan. Zet de component in een <Suspense>.

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { TabOption } from "./tabs";
import { cn } from "@/lib/utils";

/** Actieve tab; een onbekende waarde in de URL valt terug op de eerste. */
export function usePageTab(tabs: TabOption[], param = "tab"): string {
  const raw = useSearchParams().get(param);
  return tabs.some((t) => t.value === raw) ? raw! : tabs[0].value;
}

export function PageTabs({ tabs, param = "tab", label, className }: { tabs: TabOption[]; param?: string; label: string; className?: string }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const active = usePageTab(tabs, param);

  return (
    <nav aria-label={label} className={cn("overflow-x-auto overflow-y-hidden border-b border-border [scrollbar-width:none]", className)}>
      <ul className="flex gap-1">
        {tabs.map((t, i) => {
          const next = new URLSearchParams(params.toString());
          if (i === 0) next.delete(param);
          else next.set(param, t.value);
          const on = t.value === active;
          return (
            <li key={t.value}>
              <Link
                href={next.size ? `${pathname}?${next}` : pathname}
                scroll={false}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "inline-flex h-10 items-center gap-2 whitespace-nowrap border-b-2 px-3 text-sm font-medium transition-colors",
                  "focus-visible:-outline-offset-2",
                  on ? "border-brand text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
                {t.count != null && (
                  <span
                    className={cn(
                      "inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold tabular-nums",
                      on ? "bg-brand-tint text-brand" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {t.count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
