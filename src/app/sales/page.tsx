import { AppShell } from "@/components/app-shell";
import { SkeletonKpis, SkeletonTable } from "@/components/skeleton";
import { BADGES } from "@/lib/dummy-data";

export const metadata = { title: "Ticketing" };

export default function SalesPage() {
  return (
    <AppShell title="Ticketing" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Ticketing</h1>
        <p className="mt-2 text-sm text-muted-foreground">Laadtoestand: skeletons in de vorm van de echte content, zodat niets springt.</p>
      </div>
      <SkeletonKpis />
      <SkeletonTable />
    </AppShell>
  );
}
