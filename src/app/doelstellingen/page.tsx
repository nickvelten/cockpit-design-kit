import { AppShell } from "@/components/app-shell";
import { BADGES, GOALS } from "@/lib/dummy-data";

export const metadata = { title: "Doelstellingen" };

export default function GoalsPage() {
  return (
    <AppShell title="Doelstellingen" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Doelstellingen</h1>
        <p className="mt-2 text-sm text-muted-foreground">Voortgangskaarten: één brandkleur voor de balk, de rest neutraal.</p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2">
        {GOALS.map((g) => {
          const pct = g.invert
            ? Math.min(100, Math.round((g.target / g.current) * 100))
            : Math.min(100, Math.round((g.current / g.target) * 100));
          return (
            <div key={g.title} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-sm">{g.title}</div>
                  <div className="text-sm text-muted-foreground">{g.owner}</div>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-tint text-brand tabular-nums">{pct}%</span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl font-bold tracking-tight tabular-nums">
                  {g.current}
                  {g.unit}
                </span>
                <span className="text-sm text-muted-foreground tabular-nums">
                  / {g.target}
                  {g.unit}
                </span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </section>
    </AppShell>
  );
}
