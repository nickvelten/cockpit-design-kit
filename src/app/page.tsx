import Link from "next/link";
import { ArrowRight, Ticket, IdCard, ShoppingBag, Percent } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { KpiCard } from "@/components/kpi-card";
import { MatchCard } from "@/components/match-card";
import { RevenueChart } from "@/components/revenue-chart";
import { BADGES, KPIS, euro, orderDatum, ORDERS, STATUS_STYLE, WEEKLY } from "@/lib/dummy-data";

const ICONS = { tickets: Ticket, seizoenkaarten: IdCard, fanshop: ShoppingBag, bezetting: Percent } as const;

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Fictieve data in FC Twente-branding. Dit is de demo van de Cockpit Design Kit; verander merk en kleur op de{" "}
          <Link href="/stijlgids" className="font-medium text-brand hover:underline">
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
            trend={k.trend}
            footer={k.footer}
            href={k.href}
          />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-xl border border-border bg-card p-5 lg:col-span-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="section-title">Fanshop-omzet</div>
              <div className="text-sm text-muted-foreground">Per week, laatste 9 weken</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold tabular-nums tracking-tight">€ 412k</div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">+12% t.o.v. vorige periode</span>
            </div>
          </div>
          <RevenueChart data={WEEKLY} className="mt-4 h-52" />
        </div>

        <div className="lg:col-span-2">
          <MatchCard />
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between p-5 pb-3">
          <div>
            <div className="section-title">Recente fanshop-orders</div>
            <div className="text-sm text-muted-foreground">Nieuwste eerst</div>
          </div>
          <Link href="/orders" className="group inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">
            Alle orders
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {ORDERS.slice(0, 5).map((o) => (
            <li key={o.id} className="row-hover flex items-center justify-between gap-3 px-5 py-3 text-sm">
              <div className="min-w-0">
                <div className="truncate font-medium">{o.klant}</div>
                <div className="font-mono text-xs text-muted-foreground">
                  {o.id} · {orderDatum(o)}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[o.status].className}`}>
                  {STATUS_STYLE[o.status].label}
                </span>
                <span className="font-medium tabular-nums">{euro(o.bedrag)}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}
