# Cockpit Design Kit

Generieke versie van de huisstijl achter **BOXR Cockpit** en **Homan Dashboard**: sidebar op een gekleurd canvas, zwevend contentpaneel, Geist + display-font, één accentkleur. Merk en functionaliteit vul je zelf in.

**Live demo:** https://cockpit-design-kit.vercel.app — in FC Twente-branding (fan-referentie, fictieve data; het clublogo is eigendom van FC Twente en zit alleen in de demo). Op de pagina *Stijlgids* kun je brandkleur, canvas en radius live wisselen om te zien wat er meebeweegt.

Lees eerst [`DESIGN.md`](DESIGN.md). Dat is het document dat de stijl beschrijft en werkt ook los van de code (bijvoorbeeld als context voor een AI-assistent).

## Inhoud

De repo is zelf een draaiend Next.js 16-project. De kit zit in drie bestanden plus componenten; de rest is demo.

```
cockpit-design-kit/
├── DESIGN.md                        ← stijlgids: principes, anatomie, tokens, componentregels
├── src/app/globals.css              ← KIT: tokens, light/dark, page-shell, page-panel, utilities
├── src/app/layout.tsx               ← KIT: fonts + thema-bootstrap
├── src/components/
│   ├── app-shell.tsx                ← KIT: canvas + sidebar + paneel + header + mobiele drawer
│   ├── sidebar.tsx                  ← KIT: navigatie met secties, actieve pill, badges
│   ├── kpi-card.tsx                 ← KIT: voorbeeldkaart
│   └── brand-picker.tsx             ← demo: live wisselen van brand/canvas/radius
├── src/app/{page,orders,...}.tsx    ← demo-pagina's met dummy data
└── src/lib/dummy-data.ts            ← demo
```

## Lokaal draaien

```bash
npm install
npm run dev
```

## Overnemen in een nieuw project

Snelste route: fork of kloon deze repo, gooi de demo-pagina's en `brand-picker.tsx` weg, en bouw je eigen pagina's met `AppShell`.

Handmatig in een bestaand project:

1. Zorg voor Next.js 16 met Tailwind v4 en shadcn/ui:
   ```bash
   npx create-next-app@latest mijn-cockpit --typescript --tailwind --app --src-dir
   cd mijn-cockpit && npx shadcn@latest init
   npm i lucide-react tw-animate-css
   ```
2. Vervang `src/app/globals.css` en `src/app/layout.tsx` door de versies uit deze kit.
3. Kopieer `src/components/app-shell.tsx`, `sidebar.tsx` en `kpi-card.tsx`. Ze verwachten `@/lib/utils` met een `cn()`-helper (shadcn init maakt die aan).
4. Zet je eigen logo in `public/` en verwijs ernaar in `sidebar.tsx` (er staat een generiek wit voorbeeld in `public/logo-white.svg`).
5. Bouw een pagina:
   ```tsx
   import { AppShell } from "@/components/app-shell";
   import { KpiCard } from "@/components/kpi-card";
   import { ShoppingCart } from "lucide-react";

   export default function Page() {
     return (
       <AppShell title="Dashboard">
         <h1 className="page-title">Dashboard</h1>
         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
           <KpiCard icon={ShoppingCart} title="Omzet" sub="Deze maand" value="€ 12.480" delta="+8%" deltaTone="up" />
         </div>
       </AppShell>
     );
   }
   ```

## Rebranden

Zoek op `VERVANG` in de bestanden. Kort samengevat:

| Wat | Waar |
|---|---|
| Brandkleur | `globals.css` → `:root` `--brand` (soft, tint en het canvas worden afgeleid) |
| Canvas: brandkleur of donkere inkt | `<html data-canvas="ink">` in `layout.tsx`, of laat het weg voor brandkleur |
| Display-font | `layout.tsx` |
| Radius (rond of strak) | `globals.css` → `--radius` |
| Logo | `components/sidebar.tsx` |
| Navigatie | `components/sidebar.tsx` → `SECTIONS` |
| App-naam in breadcrumb | `components/app-shell.tsx` → `APP_NAME` |
| Basis-fontgrootte | `globals.css` → `html { font-size }` |

Alles daarbuiten is de stijl zelf. Laat dat zoveel mogelijk staan.

## Wat er bewust níet in zit

Auth, i18n, command palette, notificaties, data-fetching en privacy-modus zitten in de echte cockpits maar zijn projectspecifiek. De hooks ervoor staan wel klaar: de zoekpill in de header, `.privacy-blur` in de CSS, en `badges` op de sidebar.

## Doorontwikkelen

Elke push naar `main` deployt automatisch naar de live demo via Vercel. Preview-deploys per branch/PR werken ook.
