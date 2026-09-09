import { AppShell } from "@/components/app-shell";
import { BADGES, ORDERS, STATUS_STYLE } from "@/lib/dummy-data";

export const metadata = { title: "Fanshop-orders" };

export default function OrdersPage() {
  return (
    <AppShell title="Fanshop-orders" badges={BADGES} userName="Sanne Bos">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="page-title">Fanshop-orders</h1>
          <p className="mt-2 text-sm text-muted-foreground">Tabelpatroon: uppercase koppen, tabulaire cijfers rechts, rij-hover met brand-streep.</p>
        </div>
        <button type="button" className="h-9 px-4 rounded-lg bg-brand text-white text-sm font-medium hover:opacity-90 transition-opacity">
          Nieuwe order
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-muted-foreground border-b border-border">
                <th className="text-left font-medium px-5 py-3">Order</th>
                <th className="text-left font-medium px-5 py-3">Klant</th>
                <th className="text-left font-medium px-5 py-3">Status</th>
                <th className="text-left font-medium px-5 py-3">Datum</th>
                <th className="text-right font-medium px-5 py-3">Bedrag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ORDERS.map((o) => (
                <tr key={o.id} className="row-hover">
                  <td className="px-5 py-3 font-mono text-muted-foreground">{o.id}</td>
                  <td className="px-5 py-3 font-medium">{o.klant}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLE[o.status].className}`}>
                      {STATUS_STYLE[o.status].label}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{o.datum}</td>
                  <td className="px-5 py-3 text-right tabular-nums font-medium">{o.bedrag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
