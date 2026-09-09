import { AppShell } from "@/components/app-shell";
import { BADGES, USERS } from "@/lib/dummy-data";

export const metadata = { title: "Gebruikers" };

function initials(n: string) {
  return n
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function UsersPage() {
  return (
    <AppShell title="Gebruikers" badges={BADGES} userName="Sanne Bos">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="page-title">Gebruikers</h1>
          <p className="mt-2 text-sm text-muted-foreground">Lijstpatroon met initialen-avatar in brandkleur.</p>
        </div>
        <button type="button" className="h-9 px-4 rounded-lg bg-brand text-white text-sm font-medium hover:opacity-90 transition-opacity">
          Uitnodigen
        </button>
      </div>

      <ul className="bg-card rounded-xl border border-border divide-y divide-border">
        {USERS.map((u) => (
          <li key={u.email} className="row-hover flex items-center gap-4 px-5 py-3 text-sm">
            <span className="size-9 rounded-lg bg-brand text-white text-xs font-semibold inline-flex items-center justify-center shrink-0">
              {initials(u.naam)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-medium truncate">{u.naam}</div>
              <div className="text-xs text-muted-foreground truncate">{u.email}</div>
            </div>
            <span className="hidden sm:inline text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{u.rol}</span>
            <span className="hidden md:inline text-xs text-muted-foreground w-32 text-right">{u.actief}</span>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
