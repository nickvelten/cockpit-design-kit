# Cockpit Design Kit

Generieke huisstijl voor interne dashboards: sidebar op een gekleurd canvas, zwevend contentpaneel, Geist + display-font, één accentkleur. Merk en functionaliteit vul je zelf in.

**Live demo:** https://cockpit-design-kit.vercel.app — in FC Twente-branding (fan-referentie, fictieve data; het clublogo is eigendom van FC Twente en zit alleen in de demo). Op de pagina *Stijlgids* kun je brandkleur, canvas en radius live wisselen om te zien wat er meebeweegt.

| Light | Dark |
|---|---|
| ![Dashboard, light](docs/screenshot-light.png) | ![Dashboard, dark](docs/screenshot-dark.png) |

| Stijlgids | Login | Mobiel |
|---|---|---|
| ![Stijlgids](docs/screenshot-stijlgids.png) | ![Login](docs/screenshot-login.png) | ![Mobiel](docs/screenshot-mobile.png) |

Lees eerst [`DESIGN.md`](DESIGN.md). Dat is het document dat de stijl beschrijft en werkt ook los van de code (bijvoorbeeld als context voor een AI-assistent).

## Inhoud

De repo is zelf een draaiend Next.js 16-project. De kit zit in een paar bestanden plus componenten; de rest is demo.

```
cockpit-design-kit/
├── DESIGN.md                        ← stijlgids: principes, anatomie, tokens, componentregels
├── src/app/globals.css              ← KIT: tokens, light/dark, page-shell, page-panel, utilities
├── src/app/layout.tsx               ← KIT: fonts + thema-bootstrap
├── src/lib/nav.ts                   ← KIT: één navigatiebron voor sidebar én command palette
├── src/lib/{theme,period,stored}.ts ← KIT: thema Auto/Licht/Donker, periodes, voorkeuren per browser
├── src/components/
│   ├── app-shell.tsx                ← KIT: canvas + sidebar + paneel + header + drawer + ⌘K + user-menu
│   ├── sidebar.tsx                  ← KIT: navigatie met secties, actieve pill, badges
│   ├── command-palette.tsx          ← KIT: ⌘K zoeken over de navigatie
│   ├── dropdown-menu.tsx            ← KIT: menu onder een trigger
│   ├── dialog.tsx                   ← KIT: modale dialoog
│   ├── tabs.tsx                     ← KIT: Tabs + Segmented
│   ├── toast.tsx                    ← KIT: toast() + <Toaster/>
│   ├── kpi-card.tsx                 ← KIT: KPI-kaart
│   ├── data-table.tsx               ← KIT: sorteerbare tabel, kaarten op mobiel
│   ├── filter-bar.tsx               ← KIT: zoek-, periode- en keuzefilters in de URL + weergaven
│   ├── page-tabs.tsx                ← KIT: tabs in de URL
│   ├── confirm-dialog.tsx           ← KIT: useConfirm(), bevestigen met één await
│   ├── sparkline.tsx                ← KIT: trendlijntje
│   ├── skeleton.tsx                 ← KIT: laadtoestanden voor KPI's en tabel
│   ├── orders-client.tsx            ← demo: tabs, filters, tabel en bevestiging samen
│   ├── empty-state.tsx              ← KIT: "nog niets hier"
│   ├── error-state.tsx              ← KIT: "dit ging mis"
│   ├── mini-calendar.tsx            ← KIT: maandkalender / datumkiezer
│   ├── revenue-chart.tsx            ← demo: Recharts-staafdiagram in de tokens
│   ├── match-card.tsx               ← demo: wedstrijdkaart + stand
│   ├── brand-picker.tsx             ← demo: live wisselen van brand/canvas/radius
│   ├── settings-client.tsx          ← KIT: instellingen met tabs links en kaarten rechts
│   └── stijlgids-demos.tsx          ← demo: interactieve voorbeelden
├── src/app/{page,orders,login,...}  ← demo-pagina's met fictieve data
├── src/lib/dummy-data.ts            ← demo
├── registry.json + public/r/        ← shadcn-registry van de kit (zie hieronder)
├── scripts/strip-demo.mjs           ← maak van de demo een lege starter
└── scripts/screenshots.mjs          ← README-screenshots met headless Chrome
```

## Lokaal draaien

```bash
npm install
npm run dev
```

## Overnemen in een nieuw project

Er zijn drie routes, van snel naar handmatig.

**A. Kloon en strip de demo** (aanbevolen voor een nieuw project)

```bash
git clone https://github.com/nickvelten/cockpit-design-kit mijn-cockpit
cd mijn-cockpit
npm install
npm run strip-demo -- --name "Mijn Cockpit" --brand "#4F46E5"
```

Het script verwijdert de demo-pagina's, de brand-picker, de fictieve data en het FC Twente-logo, zet naam en brandkleur, en laat een lege startpagina achter. Daarna: logo op `public/logo-white.svg`, navigatie in `src/lib/nav.ts`, pagina's bouwen met `<AppShell>`.

**B. shadcn-registry** (alleen de shell in een bestaand Next.js + Tailwind v4-project)

```bash
npx shadcn@latest add https://cockpit-design-kit.vercel.app/r/cockpit-shell.json
```

Dat plaatst de componenten in `components/`, de navigatie in `lib/nav.ts` en de CSS als `app/cockpit-shell.css`. Vervang de inhoud van je `globals.css` door `@import "./cockpit-shell.css";` (of neem de tokens over) en laad de fonts zoals in `src/app/layout.tsx`.

**C. Handmatig** in een bestaand project:

1. Zorg voor Next.js 16 met Tailwind v4 en shadcn/ui:
   ```bash
   npx create-next-app@latest mijn-cockpit --typescript --tailwind --app --src-dir
   cd mijn-cockpit && npx shadcn@latest init
   npm i lucide-react tw-animate-css
   ```
2. Vervang `src/app/globals.css` en `src/app/layout.tsx` door de versies uit deze kit.
3. Kopieer `src/lib/{nav,theme,period,stored}.ts` en de KIT-componenten uit `src/components/`. Ze verwachten `@/lib/utils` met een `cn()`-helper (shadcn init maakt die aan).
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
| Navigatie | `src/lib/nav.ts` → `NAV` |
| App-naam in breadcrumb | `components/app-shell.tsx` → `APP_NAME` |
| Basis-fontgrootte | `globals.css` → `html { font-size }` |

Alles daarbuiten is de stijl zelf. Laat dat zoveel mogelijk staan.

## Wat er bewust níet in zit

Auth, i18n, notificaties, data-fetching en privacy-modus zijn projectspecifiek. De hooks ervoor staan wel klaar: de command palette accepteert extra bronnen, `.privacy-blur` zit in de CSS, en `badges` op de sidebar.

## Doorontwikkelen

Elke push naar `main` deployt automatisch naar de live demo via Vercel. Preview-deploys per branch/PR werken ook.

- `npm run registry` bouwt `public/r/cockpit-shell.json` opnieuw (gebeurt ook bij `npm run build`).
- `npm run screenshots` ververst de afbeeldingen in `docs/` (verwacht een dev server op poort 3456; zet `BASE=https://…` voor de live versie).
- `?theme=dark` in de URL forceert het donkere thema, handig voor screenshots.
