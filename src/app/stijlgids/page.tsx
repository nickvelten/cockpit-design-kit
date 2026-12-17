import Link from "next/link";
import { ArrowRight, Check, Bell, Package } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { BrandPicker } from "@/components/brand-picker";
import { KpiCard } from "@/components/kpi-card";
import { InteractiveDemo, StatesDemo } from "@/components/stijlgids-demos";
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
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {sub && <p className="mt-0.5 max-w-2xl text-sm text-muted-foreground">{sub}</p>}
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
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Alle tokens en patronen van de kit op één pagina. De volledige beschrijving staat in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">DESIGN.md</code> in de repo.
        </p>
      </div>

      <BrandPicker />

      <Block title="Kleur" sub="Alles is afgeleid van --brand en --ink. Wissel hierboven en kijk wat er meebeweegt.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {COLORS.map((c) => (
            <div key={c.token} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="h-16 border-b border-border" style={{ background: `var(${c.token})` }} />
              <div className="p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold">{c.name}</span>
                  <code className="font-mono text-[11px] text-muted-foreground">{c.token}</code>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{c.note}</p>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Typografie" sub="Geist voor alles, het display-font alleen voor paginatitels en de sidebar-labels. Kaarttitels zijn gewoon Geist semibold. Cijfers altijd tabulair.">
        <div className="space-y-5 rounded-xl border border-border bg-card p-5">
          <div>
            <div className="page-title">Paginatitel</div>
            <code className="font-mono text-[11px] text-muted-foreground">.page-title · display-font · clamp(1.875rem, 2.6vw, 2.625rem)</code>
          </div>
          <div>
            <div className="section-title">Kaarttitel</div>
            <div className="text-sm text-muted-foreground">Sublabel in muted-foreground</div>
            <code className="font-mono text-[11px] text-muted-foreground">.section-title · text-sm font-semibold · daaronder text-sm text-muted-foreground</code>
          </div>
          <div>
            <div className="eyebrow">Eyebrow-label</div>
            <code className="font-mono text-[11px] text-muted-foreground">.eyebrow · 11px uppercase tracking .08em muted · voor groepjes binnen een kaart</code>
          </div>
          <div>
            <div className="text-3xl font-bold tabular-nums tracking-tight">€ 128.400</div>
            <code className="font-mono text-[11px] text-muted-foreground">text-3xl font-bold tracking-tight tabular-nums</code>
          </div>
          <div>
            <p className="max-w-prose text-sm">
              Bodytekst op 14px. Rustig, exact, operator-first. Eén accentkleur, koele neutralen, hairlines in plaats van schaduwen.
            </p>
            <code className="font-mono text-[11px] text-muted-foreground">text-sm · 16px basis</code>
          </div>
        </div>
      </Block>

      <Block title="Componenten">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4 rounded-xl border border-border bg-card p-5">
            <div className="section-title">Knoppen</div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="h-9 rounded-lg bg-brand px-4 text-sm font-medium text-white">Primair</button>
              <button type="button" className="h-9 rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-muted">Secundair</button>
              <button type="button" className="h-9 rounded-lg px-4 text-sm font-medium text-muted-foreground hover:bg-muted">Ghost</button>
              <button type="button" className="h-9 rounded-lg bg-red-50 px-4 text-sm font-medium text-red-700">Verwijderen</button>
            </div>
            <div className="section-title pt-2">Pills en badges</div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">+8,2% ↑</span>
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">Wacht</span>
              <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700">-1,4% ↓</span>
              <span className="rounded-full bg-brand-tint px-2 py-0.5 text-xs font-semibold text-brand">Nieuw</span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">Neutraal</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand px-1.5 text-[10px] font-bold tabular-nums text-white">12</span>
              <kbd className="inline-flex h-5 items-center rounded border border-border bg-muted/50 px-1.5 font-mono text-[10px] text-muted-foreground">⌘K</kbd>
            </div>
            <div className="section-title pt-2">Header-controls</div>
            <p className="text-sm text-muted-foreground">Alles rechtsboven is 40px hoog en volledig rond: icoonknoppen, zoekpill en user-pill.</p>
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:bg-muted"><Bell className="size-4" /></button>
              <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand/30 bg-brand-tint text-brand"><Check className="size-4" /></button>
              <span className="flex h-10 items-center gap-2 rounded-full border border-border bg-card pl-1 pr-3 text-sm">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">SB</span>
                <span className="font-medium">Sanne Bos</span>
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <KpiCard icon={Package} title="KPI-kaart" sub="Border, geen schaduw" value="1.284" delta="+3,1%" deltaTone="up" footer="Footer-link met pijl" href="/orders" />
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="border-b border-border px-5 py-3 text-sm font-semibold">Rij-hover</div>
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

      <Block title="Interactie" sub="Tabs, segmented control, dropdown, dialoog, bevestiging, toast, sparkline en datumkiezer. Allemaal zonder library, in de tokens. De tabel met filterbalk staat op Fanshop-orders.">
        <InteractiveDemo />
      </Block>

      <Block title="Lege en foutstaten" sub="Gestippelde kaart voor 'nog niets', getinte kaart voor 'ging mis'. Beide met één duidelijke actie.">
        <StatesDemo />
      </Block>

      <Block title="Vorm en ruimte" sub="Eén --radius met vaste verhoudingen. Kaarten p-5, grids gap-4, paneel-marge 12px.">
        <div className="flex flex-wrap gap-4 rounded-xl border border-border bg-card p-5">
          {[
            ["sm", "×0.6"],
            ["md", "×0.8"],
            ["lg", "×1"],
            ["xl", "×1.4"],
            ["2xl", "×1.8"],
          ].map(([k, f]) => (
            <div key={k} className="flex flex-col items-center gap-2">
              <div className={`size-16 border border-brand/30 bg-brand-tint rounded-${k}`} />
              <code className="font-mono text-[11px] text-muted-foreground">
                rounded-{k} {f}
              </code>
            </div>
          ))}
        </div>
      </Block>

      <p className="text-sm text-muted-foreground">
        Terug naar het{" "}
        <Link href="/" className="font-medium text-brand hover:underline">
          dashboard
        </Link>
        .
      </p>
    </AppShell>
  );
}
