import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { OrdersClient } from "@/components/orders-client";
import { SkeletonTable } from "@/components/skeleton";
import { BADGES } from "@/lib/dummy-data";

export const metadata = { title: "Fanshop-orders" };

export default function OrdersPage() {
  return (
    <AppShell title="Fanshop-orders" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Fanshop-orders</h1>
        <p className="mt-2 text-sm text-muted-foreground">Tabs en filters staan in de URL, dus elke weergave is te delen. Kolommen sorteren met een klik; op mobiel worden rijen kaarten.</p>
      </div>
      <Suspense fallback={<SkeletonTable />}>
        <OrdersClient />
      </Suspense>
    </AppShell>
  );
}
