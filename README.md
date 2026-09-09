# Cockpit Design Kit

Generieke versie van de huisstijl achter **BOXR Cockpit** en **Homan Dashboard**: sidebar op een gekleurd canvas, zwevend contentpaneel, Geist + display-font, één accentkleur. Merk en functionaliteit vul je zelf in.

Lees eerst [`DESIGN.md`](DESIGN.md). Dat is het document dat de stijl beschrijft en werkt ook los van de code (bijvoorbeeld als context voor een AI-assistent).

## Inhoud

```
cockpit-design-kit/
├── DESIGN.md                 ← stijlgids: principes, anatomie, tokens, componentregels
├── README.md                 ← dit bestand
├── globals.css               ← tokens, light/dark, page-shell, page-panel, utilities
├── layout.tsx                ← root layout met fonts + dark-mode bootstrap
└── components/
    ├── app-shell.tsx         ← canvas + sidebar + paneel + header + mobiele drawer
    ├── sidebar.tsx           ← navigatie met secties, actieve pill, badges
    └── kpi-card.tsx          ← voorbeeldkaart
```

## Overnemen in een nieuw project

1. Maak een Next.js 16-project met Tailwind v4 en shadcn/ui:
   ```bash
   npx create-next-app@latest mijn-cockpit --typescript --tailwind --app --src-dir
   cd mijn-cockpit && npx shadcn@latest init
   npm i lucide-react tw-animate-css
   ```
2. Vervang `src/app/globals.css` en `src/app/layout.tsx` door de versies uit deze kit.
3. Kopieer `components/` naar `src/components/`. De componenten verwachten `@/lib/utils` met een `cn()`-helper (shadcn init maakt die aan).
4. Zet een wit logo op `public/logo-white.svg`.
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
| Brandkleur | `globals.css` → `:root` `--brand`, `--brand-soft`, `--brand-tint`; hex-waarden in `.page-shell` en `.sidebar-gradient` |
| Canvas: brandkleur of donkere inkt | `globals.css` → `.page-shell` (smaak A / smaak B) |
| Display-font | `layout.tsx` |
| Radius (rond of strak) | `globals.css` → `--radius` |
| Logo | `components/sidebar.tsx` |
| Navigatie | `components/sidebar.tsx` → `SECTIONS` |
| App-naam in breadcrumb | `components/app-shell.tsx` → `APP_NAME` |
| Basis-fontgrootte | `globals.css` → `html { font-size }` |

Alles daarbuiten is de stijl zelf. Laat dat zoveel mogelijk staan.

## Wat er bewust níet in zit

Auth, i18n, command palette, notificaties, data-fetching en privacy-modus zitten in de echte cockpits maar zijn projectspecifiek. De hooks ervoor staan wel klaar: de zoekpill in de header, `.privacy-blur` in de CSS, en `badges` op de sidebar.
