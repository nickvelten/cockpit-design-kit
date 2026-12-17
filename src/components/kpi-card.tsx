// components/kpi-card.tsx — voorbeeldkaart in de huisstijl
// Border in plaats van schaduw, icoontegel links, grote tabulaire waarde,
// delta als getinte pill, optionele footer-link die 2px meeschuift op hover.

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Sparkline } from "./sparkline";

export function KpiCard({
  icon: Icon,
  iconBg = "bg-brand-tint",
  iconColor = "text-brand",
  title,
  sub,
  value,
  delta,
  deltaTone,
  trend,
  footer,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  iconBg?: string;
  iconColor?: string;
  title: string;
  sub?: string;
  value: React.ReactNode;
  delta?: string;
  deltaTone?: "up" | "down" | "flat";
  /** Laatste waarden, oud naar nieuw: tekent een sparkline. */
  trend?: number[];
  footer?: string;
  href?: string;
}) {
  const deltaClass =
    deltaTone === "up"
      ? "text-emerald-700 bg-emerald-50"
      : deltaTone === "down"
        ? "text-red-700 bg-red-50"
        : "text-muted-foreground bg-muted";

  return (
    <div className="bg-card rounded-xl border border-border p-5 flex flex-col hover:border-foreground/20 transition-colors">
      <div className="flex items-start gap-3 min-w-0">
        <div className={`size-11 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}>
          <Icon className={`size-5 ${iconColor}`} />
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-sm text-foreground truncate">{title}</div>
          {sub && <div className="text-sm text-muted-foreground truncate">{sub}</div>}
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2 flex-wrap">
        <span className="text-3xl font-bold tracking-tight tabular-nums text-foreground">{value}</span>
        {delta && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${deltaClass}`}>
            {delta} {deltaTone === "up" ? "↑" : deltaTone === "down" ? "↓" : ""}
          </span>
        )}
        {trend && <Sparkline values={trend} className="ml-auto w-20 self-center text-brand" />}
      </div>

      {footer && href && (
        <Link
          href={href}
          className="mt-5 -mx-5 -mb-5 px-5 py-3 text-sm text-muted-foreground hover:text-brand flex items-center justify-between border-t border-border transition-colors group"
        >
          {footer}
          <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      )}
    </div>
  );
}
