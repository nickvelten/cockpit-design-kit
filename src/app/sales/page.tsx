import { AppShell } from "@/components/app-shell";
import { BADGES } from "@/lib/dummy-data";

export const metadata = { title: "Ticketing" };

export default function SalesPage() {
  return (
    <AppShell title="Ticketing" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Ticketing</h1>
        <p className="mt-2 text-sm text-muted-foreground">Laadtoestand: skeletons in de vorm van de echte content, zodat niets springt.</p>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-card rounded-xl border border-border p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="skeleton size-11 rounded-xl" />
              <div className="space-y-2 flex-1">
                <div className="skeleton h-3.5 w-2/3" />
                <div className="skeleton h-3 w-1/2" />
              </div>
            </div>
            <div className="skeleton h-8 w-1/2" />
          </div>
        ))}
      </section>
      <div className="bg-card rounded-xl border border-border p-5 space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-4" style={{ width: `${90 - i * 8}%` }} />
        ))}
      </div>
    </AppShell>
  );
}
