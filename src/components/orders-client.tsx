"use client";

// components/orders-client.tsx — demo: PageTabs, FilterBar, DataTable en
// useConfirm samen op één pagina. Alles wat je kiest staat in de URL.

import { useState } from "react";
import { SearchX } from "lucide-react";
import { useConfirm } from "./confirm-dialog";
import { DataTable, type Column } from "./data-table";
import { EmptyState } from "./empty-state";
import { FilterBar, PeriodFilter, SearchFilter, SelectFilter, useFilters, usePeriod } from "./filter-bar";
import { PageTabs, usePageTab } from "./page-tabs";
import { toast } from "./toast";
import { euro, KANALEN, ORDERS, orderDatum, STATUS_STYLE, type Order } from "@/lib/dummy-data";
import { inPeriod, shiftDays, today } from "@/lib/period";

export function OrdersClient() {
  const [orders, setOrders] = useState(ORDERS);
  const { confirm, confirmDialog } = useConfirm();
  const { get } = useFilters();
  const { period } = usePeriod();

  const q = (get("q") ?? "").toLowerCase();
  const kanaal = get("kanaal");
  const now = today();
  const filtered = orders.filter(
    (o) =>
      (!q || `${o.id} ${o.klant}`.toLowerCase().includes(q)) &&
      (!kanaal || o.kanaal === kanaal) &&
      inPeriod(shiftDays(now, -o.dagen), period),
  );

  const tabs = [
    { value: "alle", label: "Alle", count: filtered.length },
    ...(["open", "wacht", "verzonden"] as const).map((s) => ({
      value: s,
      label: STATUS_STYLE[s].label,
      count: filtered.filter((o) => o.status === s).length,
    })),
  ];
  const tab = usePageTab(tabs);
  const rows = tab === "alle" ? filtered : filtered.filter((o) => o.status === tab);

  async function cancel(o: Order) {
    const ok = await confirm({
      title: `Order ${o.id} annuleren?`,
      description: `${o.klant} krijgt bericht en ${euro(o.bedrag)} wordt teruggestort. Dit kan niet ongedaan worden gemaakt.`,
      confirmLabel: "Order annuleren",
      cancelLabel: "Behouden",
      danger: true,
    });
    if (!ok) return;
    setOrders((all) => all.filter((x) => x.id !== o.id));
    toast(`Order ${o.id} geannuleerd`, { tone: "info" });
  }

  const columns: Column<Order>[] = [
    { key: "klant", header: "Klant", cell: (o) => <span className="font-medium">{o.klant}</span>, sort: (o) => o.klant },
    { key: "id", header: "Order", cell: (o) => <span className="font-mono text-muted-foreground">{o.id}</span>, sort: (o) => o.id, detail: true },
    {
      key: "status",
      header: "Status",
      cell: (o) => (
        <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[o.status].className}`}>{STATUS_STYLE[o.status].label}</span>
      ),
      sort: (o) => STATUS_STYLE[o.status].label,
    },
    { key: "kanaal", header: "Kanaal", cell: (o) => o.kanaal, sort: (o) => o.kanaal, detail: true },
    { key: "datum", header: "Datum", cell: (o) => <span className="whitespace-nowrap text-muted-foreground">{orderDatum(o)}</span>, sort: (o) => -o.dagen, detail: true },
    { key: "bedrag", header: "Bedrag", cell: (o) => <span className="whitespace-nowrap font-medium">{euro(o.bedrag)}</span>, sort: (o) => o.bedrag, numeric: true },
    {
      key: "actie",
      header: "Actie",
      detail: true,
      cell: (o) =>
        o.status === "verzonden" ? (
          <span className="text-muted-foreground">Geen</span>
        ) : (
          <button type="button" onClick={() => cancel(o)} aria-label={`Annuleer order ${o.id}`} className="font-medium text-red-700 hover:underline">
            Annuleren
          </button>
        ),
    },
  ];

  return (
    <div className="space-y-4">
      <PageTabs tabs={tabs} label="Orderstatus" />
      <FilterBar>
        <SearchFilter placeholder="Zoek op klant of order…" />
        <PeriodFilter />
        <SelectFilter param="kanaal" label="Kanaal" options={KANALEN.map((k) => ({ value: k, label: k }))} />
      </FilterBar>
      <DataTable
        label="Orders"
        columns={columns}
        rows={rows}
        rowKey={(o) => o.id}
        empty={<EmptyState icon={SearchX} title="Geen orders gevonden" description="Pas je filters aan of kies een ruimere periode." />}
      />
      {confirmDialog}
    </div>
  );
}
