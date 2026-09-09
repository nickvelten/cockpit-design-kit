import Link from "next/link";
import { ArrowRight, Check, Bell, Package } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { BrandPicker } from "@/components/brand-picker";
import { KpiCard } from "@/components/kpi-card";
import { BADGES } from "@/lib/dummy-data";

export const metadata = { title: "Stijlgids" };

const COLORS: { name: string; token: string; note: string }[] = [
  { name: "Brand", token: "--brand", note: "De enige accentkleur. ≤10% van het scherm." },
  { name: "Brand soft", token: "--brand-soft", note: "Tweede chart-serie, zachte fills." },
  { name: "Brand tint", token: "--brand-tint", note: "Badges, row-hover, accentvlakken." },
  { name: "Ink", token: "--ink", note: "Tekst en sidebar-basis." },
  { name: "Canvas", token: "--canvas", note: "Body-fallback achter het gradient-canvas." },
  { name: "Panel", token: "--panel", note: "Het zwevende contentpaneel." },
  { name: "Card", token: "--card", note: "Kaarten en popovers." },
  { name: "Muted", token: "--muted", note: "Achtergrond van rustige vlakken." },
  { name: "Muted foreground", token: "--muted-foreground", note: "Sublabels, metadata." },
  { name: "Border", token: "--border", note: "Hairlines in plaats van schaduw." },
  { name: "Destructive", token: "--destructive", note: "Alleen als tint + tekst." },
];

function Block({ title, children, sub }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div>
        <div className="section-title">{title}</div>
        {sub && <p className="text-sm text-muted-foreground mt-1">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <AppShell title="Stijlgids" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Stijlgids</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
          Alle tokens en patronen van de kit op één pagina. De volledige beschrijving staat in{" "}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">DESIGN.md</code> in de repo.
        </p>
      </div>

      <BrandPicker />

      <Block title="Kleur" sub="Alles is afgeleid van --brand en --ink. Wissel hierboven en kijk wat er meebeweegt.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {COLORS.map((c) => (
            <div key={c.token} className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="h-16 border-b border-border" style={{ background: `var(${c.token})` }} />
              <div className="p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold">{c.name}</span>
                  <code className="font-mono text-[11px] text-muted-foreground">{c.token}</code>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{c.note}</p>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Typografie" sub="Geist voor alles, Archivo Black alleen voor koppen en sectielabels. Cijfers altijd tabulair.">
        <div className="bg-card rounded-xl border border-border p-5 space-y-5">
          <div>
            <div className="page-title">Paginatitel</div>
            <code className="font-mono text-[11px] text-muted-foreground">.page-title · clamp(1.875rem, 2.6vw, 2.625rem) · italic uppercase</code>
          </div>
          <div>
            <div className="section-title">Sectietitel</div>
            <code className="font-mono text-[11px] text-muted-foreground">.section-title · 0.7rem uppercase tracking .08em</code>
          </div>
          <div>
            <div className="text-sm font-semibold">Kaarttitel</div>
            <div className="text-sm text-muted-foreground">Sublabel in muted-foreground</div>
            <code className="font-mono text-[11px] text-muted-foreground">text-sm font-semibold · text-sm text-muted-foreground</code>
          </div>
          <div>
            <div className="text-3xl font-bold tracking-tight tabular-nums">€ 128.400</div>
            <code className="font-mono text-[11px] text-muted-foreground">text-3xl font-bold tracking-tight tabular-nums</code>
          </div>
          <div>
            <p className="text-sm max-w-prose">
              Bodytekst op 14px. Rustig, exact, operator-first. Eén accentkleur, koele neutralen, hairlines in plaats van schaduwen.
            </p>
            <code className="font-mono text-[11px] text-muted-foreground">text-sm · 16px basis</code>
          </div>
        </div>
      </Block>

      <Block title="Componenten">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="bg-card rounded-xl border border-border p-5 space-y-4">
            <div className="text-sm font-semibold">Knoppen</div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="h-9 px-4 rounded-lg bg-brand text-white text-sm font-medium">Primair</button>
              <button type="button" className="h-9 px-4 rounded-lg border border-border bg-card text-sm font-medium hover:bg-muted">Secundair</button>
              <button type="button" className="h-9 px-4 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted">Ghost</button>
              <button type="button" className="h-9 px-4 rounded-lg bg-red-50 text-red-700 text-sm font-medium">Verwijderen</button>
            </div>
            <div className="text-sm font-semibold pt-2">Pills en badges</div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">+8,2% ↑</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">Wacht</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700">-1,4% ↓</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-tint text-brand">Nieuw</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">Neutraal</span>
              <span className="text-[10px] font-bold tabular-nums px-1.5 min-w-[20px] h-5 rounded-full inline-flex items-center justify-center bg-brand text-white">12</span>
              <kbd className="inline-flex items-center px-1.5 h-5 rounded border border-border bg-muted/50 text-[10px] font-mono text-muted-foreground">⌘K</kbd>
            </div>
            <div className="text-sm font-semibold pt-2">Icoonknoppen</div>
            <div className="flex items-center gap-2">
              <button type="button" className="h-10 w-10 rounded-full border border-border bg-card text-muted-foreground inline-flex items-center justify-center hover:bg-muted"><Bell className="size-4" /></button>
              <button type="button" className="h-10 w-10 rounded-full border border-brand/30 bg-brand-tint text-brand inline-flex items-center justify-center"><Check className="size-4" /></button>
            </div>
          </div>

          <div className="space-y-4">
            <KpiCard icon={Package} title="KPI-kaart" sub="Border, geen schaduw" value="1.284" delta="+3,1%" deltaTone="up" footer="Footer-link met pijl" href="/orders" />
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="px-5 py-3 text-sm font-semibold border-b border-border">Rij-hover</div>
              <ul className="divide-y divide-border text-sm">
                {["Eerste rij", "Tweede rij", "Derde rij"].map((r) => (
                  <li key={r} className="row-hover flex items-center justify-between px-5 py-3">
                    <span>{r}</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Block>

      <Block title="Vorm en ruimte" sub="Eén --radius met vaste verhoudingen. Kaarten p-5, grids gap-4, paneel-marge 12px.">
        <div className="bg-card rounded-xl border border-border p-5 flex flex-wrap gap-4">
          {[
            ["sm", "×0.6"],
            ["md", "×0.8"],
            ["lg", "×1"],
            ["xl", "×1.4"],
            ["2xl", "×1.8"],
          ].map(([k, f]) => (
            <div key={k} className="flex flex-col items-center gap-2">
              <div className={`size-16 bg-brand-tint border border-brand/30 rounded-${k}`} />
              <code className="font-mono text-[11px] text-muted-foreground">rounded-{k} {f}</code>
            </div>
          ))}
        </div>
      </Block>

      <p className="text-sm text-muted-foreground">
        Terug naar het{" "}
        <Link href="/" className="text-brand font-medium hover:underline">
          dashboard
        </Link>
        .
      </p>
    </AppShell>
  );
}
