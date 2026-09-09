import Link from "next/link";
import { ArrowRight, Ticket, IdCard, ShoppingBag, Percent } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { KpiCard } from "@/components/kpi-card";
import { BADGES, KPIS, ORDERS, STATUS_STYLE, WEEKLY } from "@/lib/dummy-data";

const ICONS = { tickets: Ticket, seizoenkaarten: IdCard, fanshop: ShoppingBag, bezetting: Percent } as const;

export default function DashboardPage() {
  const max = Math.max(...WEEKLY.map((w) => w.value));
  return (
    <AppShell title="Dashboard" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Fictieve data in FC Twente-branding. Dit is de demo van de Cockpit Design Kit; verander merk en kleur op de{" "}
          <Link href="/stijlgids" className="text-brand font-medium hover:underline">
            stijlgids
          </Link>
          .
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k) => (
          <KpiCard
            key={k.key}
            icon={ICONS[k.key as keyof typeof ICONS]}
            title={k.title}
            sub={k.sub}
            value={k.value}
            delta={k.delta}
            deltaTone={k.tone}
            footer={k.footer}
            href={k.href}
          />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="bg-card rounded-xl border border-border p-5 lg:col-span-3">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="section-title">Fanshop-omzet per week</div>
              <div className="mt-1 text-2xl font-bold tracking-tight tabular-nums">€ 412k</div>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">+12% t.o.v. vorige periode</span>
          </div>
          <div className="mt-6 flex items-end gap-2 h-40">
            {WEEKLY.map((w, i) => (
              <div key={w.week} className="flex-1 h-full flex flex-col items-center gap-2 min-w-0">
                <div className="flex-1 w-full flex items-end">
                  <div
                    className={i === WEEKLY.length - 1 ? "w-full rounded-md bg-brand" : "w-full rounded-md bg-brand-soft"}
                    style={{ height: `${(w.value / max) * 100}%` }}
                    title={`${w.week}: € ${w.value}k`}
                  />
                </div>
                <span className="text-[11px] text-muted-foreground tabular-nums">{w.week}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border lg:col-span-2 flex flex-col">
          <div className="p-5 pb-3">
            <div className="section-title">Recente fanshop-orders</div>
          </div>
          <ul className="flex-1 divide-y divide-border">
            {ORDERS.slice(0, 5).map((o) => (
              <li key={o.id} className="row-hover flex items-center justify-between gap-3 px-5 py-3 text-sm">
                <div className="min-w-0">
                  <div className="font-medium truncate">{o.klant}</div>
                  <div className="text-xs text-muted-foreground font-mono">{o.id} · {o.datum}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLE[o.status].className}`}>
                    {STATUS_STYLE[o.status].label}
                  </span>
                  <span className="tabular-nums font-medium">{o.bedrag}</span>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="/orders"
            className="px-5 py-3 text-sm text-muted-foreground hover:text-brand flex items-center justify-between border-t border-border transition-colors group"
          >
            Alle fanshop-orders
            <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
