// components/skeleton.tsx — laadtoestanden in de vorm van de echte content
// Zelfde maten als KpiCard en DataTable, zodat er niets verspringt.

export function SkeletonKpis({ count = 4 }: { count?: number }) {
  return (
    <div aria-busy="true" aria-label="Laden" role="status" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="space-y-4 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="skeleton size-11 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-3.5 w-2/3" />
              <div className="skeleton h-3 w-1/2" />
            </div>
          </div>
          <div className="skeleton h-8 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 6 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Laden" role="status" className="divide-y divide-border rounded-xl border border-border bg-card">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-6 px-5 py-4">
          <div className="skeleton h-3.5 w-16" />
          <div className="skeleton h-3.5 flex-1" />
          <div className="skeleton h-3.5 w-20" />
        </div>
      ))}
    </div>
  );
}
