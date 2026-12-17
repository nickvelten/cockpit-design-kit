---
name: Cockpit Shell
description: Generiek dashboard-design (sidebar op gekleurd canvas, zwevend contentpaneel). Merk, kleuren en functionaliteit zijn vrij in te vullen.
stack: Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui · lucide-react · next/font
colors:
  brand: "#CA0216"                                        # VERVANG — de enige accentkleur (demo: FC Twente-rood)
  brand-soft: "color-mix(in oklch, var(--brand) 60%, white)"  # afgeleid: charts, secundaire fills
  brand-tint: "color-mix(in oklch, var(--brand) 9%, white)"   # afgeleid: badges, row-hover
  ink: "oklch(0.16 0.01 250)"           # primaire tekst + donkere sidebar-basis
  canvas: "oklch(0.92 0.004 250)"       # buitenste body-kleur (fallback achter het gradient-canvas)
  panel: "oklch(0.975 0.003 250)"       # het zwevende contentpaneel
  card: "oklch(1 0 0)"                  # kaarten en popovers
  muted-foreground: "oklch(0.5 0.01 250)"
  border: "oklch(0.92 0.005 250)"
  destructive: "oklch(0.62 0.21 27)"
typography:
  sans: "Geist, Geist Fallback, ui-sans-serif, system-ui, sans-serif"
  mono: "Geist Mono, ui-monospace, monospace"
  display: "Archivo Black, system-ui, sans-serif"   # VERVANG door je eigen display-font
  base-size: "16px"                                  # 16.5px leest prettiger voor oudere gebruikers
rounded:
  radius: "0.875rem"      # rond; 0.5rem is strakker — één knop, alles schaalt mee
  panel: "18px / 22px"    # mobiel / desktop
  nav-item: "8px"
layout:
  sidebar-width: "240px"
  panel-margin: "8px / 12px"   # mobiel / desktop, links altijd 0 (sidebar staat tegen het paneel)
  header-height: "68px"
  content-padding: "20px / 28px"
  desktop-breakpoint: "1024px"
---

# Cockpit Shell — Design System

Dit document beschrijft de **generieke stijl** van de kit: de sidebar, het zwevende contentpaneel, de fonts, de uitlijning en de componentregels. Het is bedoeld om zo over te nemen in een nieuw project, waarna je alleen nog **merk (logo, brandkleur, display-font)** en **functionaliteit (navigatie-items, pagina's)** invult.

Bijbehorende bestanden in deze map:

| Bestand | Wat |
|---|---|
| `src/app/globals.css` | Alle tokens, light/dark, page-shell, page-panel, page-title, utilities. Copy-paste. |
| `src/app/layout.tsx` | Root layout met font-loading en thema-bootstrap. |
| `src/components/app-shell.tsx` | Shell: sidebar + paneel + header + drawer op mobiel. |
| `src/components/sidebar.tsx` | Sidebar met secties, actieve pill, badges. |
| `src/components/kpi-card.tsx` | KPI-kaart in de huisstijl. |
| `src/components/command-palette.tsx` | ⌘K zoeken over `src/lib/nav.ts`. |
| `src/components/dropdown-menu.tsx`, `dialog.tsx`, `tabs.tsx`, `toast.tsx` | Menu, dialoog, tabs/segmented, toasts. |
| `src/components/data-table.tsx` | Sorteerbare tabel, kaarten op mobiel. |
| `src/components/filter-bar.tsx`, `page-tabs.tsx` | Filters, opgeslagen weergaven en tabs in de URL. |
| `src/components/confirm-dialog.tsx` | `await confirm({…})` in plaats van `window.confirm()`. |
| `src/components/sparkline.tsx`, `skeleton.tsx` | Trendlijntje en laadtoestanden. |
| `src/lib/theme.ts`, `period.ts`, `stored.ts` | Thema, periodes en voorkeuren per browser. |
| `src/components/empty-state.tsx`, `error-state.tsx` | Lege en foutstaten. |
| `src/components/mini-calendar.tsx` | Maandkalender / datumkiezer. |
| `src/components/settings-client.tsx` | Instellingen: tabs links (220px), kaarten met rijen rechts. |
| `README.md` | Stappenplan om het over te nemen en te rebranden. |

Live demo in FC Twente-branding (fan-referentie, fictieve data): https://cockpit-design-kit.vercel.app

---

## 1. Het idee in één alinea

Eén **gekleurd canvas** (de brandkleur, of een donkere inkt-tint) vult het hele scherm. De **sidebar staat direct op dat canvas**, zonder eigen vlak of rand. Rechts ervan **zweeft een licht contentpaneel** met afgeronde hoeken, een zachte schaduw en een dunne accentstrip bovenaan. Het actieve navigatie-item is een **massieve witte pill** in dezelfde kleur als het paneel, waardoor navigatie visueel in de content overloopt. Verder: één accentkleur, spaarzaam gebruikt; koele neutrale grijzen; hairline-borders in plaats van schaduwen op kaarten; tabulaire cijfers overal waar getallen staan.

Wat het **niet** is: geen glassmorphism, geen gradient-tekst, geen icon-card-grids als decoratie, geen neon, geen zware chrome. Het is rustig, exact en operator-first.

---

## 2. Layout-anatomie

```
┌──────────────────────────────────────────────────────────────────┐
│ CANVAS (brand-gradient of ink-gradient, optioneel 24px dot-grid) │
│                                                                  │
│  ┌ SIDEBAR 240px ┐  ┌ PAGE-PANEL (zweeft, radius 22, shadow) ──┐ │
│  │ (transparant) │  │ ▔▔▔ accentstrip 4px brand → transparant  │ │
│  │               │  │ HEADER 68px: breadcrumb · zoek · iconen  │ │
│  │ logo          │  │──────────────────────────────────────────│ │
│  │               │  │                                          │ │
│  │ SECTIE        │  │  MAIN  px-5 lg:px-7  py-6  space-y-6     │ │
│  │  ● actief     │  │                                          │ │
│  │  ○ item       │  │  [kaart] [kaart] [kaart]                 │ │
│  │  ○ item       │  │                                          │ │
│  │               │  │                                          │ │
│  │ SECTIE        │  │                                          │ │
│  │  ○ item       │  │                                          │ │
│  │               │  │                                          │ │
│  │ ───────────── │  │                                          │ │
│  │ credits · v1  │  │                                          │ │
│  └───────────────┘  └──────────────────────────────────────────┘ │
│   marge 12px rondom paneel, links 0                              │
└──────────────────────────────────────────────────────────────────┘
```

### 2.1 Canvas (`.page-shell`)
- `display:flex; min-height:100dvh; position:relative`.
- Achtergrond = drie lagen: (1) radiale lichtvlek linksboven `rgba(255,255,255,.12)`, (2) optioneel dot-grid `24px × 24px` met 1px puntjes `rgba(255,255,255,.10)`, (3) verticale gradient van de canvaskleur: iets lichter bovenaan → basis op 45% → duidelijk donkerder onderaan.
- **Twee smaken**: brandkleur als canvas (bv. blauw) of donkere inkt als canvas (bv. leisteen, eventueel met per portaal een andere tint). Kies er één. Bij een lichte of felle brandkleur werkt de inkt-variant beter.
- Dark mode: canvas wordt near-black met een vleug brand in de dot-grid.

### 2.2 Sidebar (`<aside>`)
- Desktop (≥1024px): `position:sticky; top:0; width:240px; height:100vh; flex-shrink:0; z-index:10`, **achtergrond transparant**, tekst wit.
- Verborgen onder 1024px; dan een drawer `w-[min(18rem,80vw)]` met eigen gradient-achtergrond, backdrop `bg-black/50 backdrop-blur-sm`, sluit op Escape en bij navigatie, body-scroll lock, focus terug naar hamburger.
- **Logo-blok**: `px-5 pt-6 pb-5`, logo in wit, hoogte ±24px, links uitgelijnd.
- **Nav**: `flex-1 px-3 pb-3 space-y-4 overflow-y-auto`.
- **Sectiekop**: `px-3 pt-2 pb-1`, 12px, `font-semibold uppercase tracking-[0.1em]`, `text-white/70`, in de display-font, italic. De kop is een knop die de sectie in- en uitklapt; ingeklapt blijft de actieve pagina zichtbaar. Keuze onthouden in `localStorage`.
- **Nav-rij**: `flex items-center gap-3 rounded-[8px] px-3 py-2 text-sm font-medium transition-colors`, icoon 15–18px.
  - actief: `bg-white text-[brand]`, icoon in brand (rustiger variant: `bg-card text-ink` met icoon in brand).
  - inactief: `text-white/70 hover:bg-white/10 hover:text-white`; icoon `text-white/60`, op hover wit.
  - uitgeschakeld / binnenkort: `text-white/50 cursor-default`, label "Binnenkort" verschijnt alleen op hover (9px uppercase).
  - badge: pill `h-5 min-w-[20px] rounded-full text-[10px] font-bold tabular-nums`, wit met brand-tekst; op actieve rij omgekeerd.
- **Footer**: `px-3 pt-3 border-t border-white/10`, 11px `text-white/45` gecentreerd, credits + versienummer in mono.
- Active-state logica: index-routes (`/`, `/klant`, `/medewerker`) alleen exact matchen, andere routes ook op prefix.

### 2.3 Contentpaneel (`.page-panel`)
- `flex:1; min-width:0; display:flex; flex-direction:column; overflow:hidden; position:relative; z-index:1`.
- Mobiel: `margin: 8px 8px 8px 0; border-radius: 18px; min-height: calc(100vh - 16px)`.
- Desktop ≥1024px: `margin: 12px 12px 12px 0; border-radius: 22px; min-height: calc(100vh - 24px)`.
- Achtergrond: `panel` (licht, een haar van wit). Dark: `oklch(0.14–0.18 …)`.
- Schaduw: `0 1px 2px rgba(0,0,0,.16), 0 12px 32px -12px rgba(0,0,0,.42)`.
- **Accentstrip** via `::before`: 3px (desktop 4px) bovenaan, `linear-gradient(90deg, brand 0%, brand 22%, transparent 100%)`, radius mee met het paneel. Optioneel: tijdens laden een sweep-animatie (`background-size:200%` + keyframes).
- Routewissel: content faded 320ms in (`opacity 0→1, translateY(4px)→0`).

### 2.4 Header (in het paneel)
- `h-[68px] shrink-0 flex items-center justify-between gap-4 px-5 lg:px-7`.
- Links: hamburger (alleen <1024px, `h-9 w-9 rounded-lg`), dan breadcrumb: `<appnaam muted>` › `<paginatitel font-semibold>`, optioneel een badge `rounded-full bg-brand-tint text-brand text-[11px]`.
- Rechts, `gap-2`, **alles 40px hoog en volledig rond**: themakeuze (Auto / Licht / Donker) en andere icoonknoppen `h-10 w-10 rounded-full border bg-card`, **zoekpill** (`h-10 pl-4 pr-2 rounded-full bg-card border text-muted-foreground`, met `<kbd>⌘K</kbd>` rechts, opent de command palette), **user-pill** `h-10 rounded-full border bg-card pl-1 pr-2.5` met ronde initialen-avatar in brand, naam en chevron; opent een dropdown met Profiel, Instellingen, Uitloggen.

### 2.5 Main
- `px-5 lg:px-7 py-6 flex-1 space-y-6 overflow-y-auto`.
- Paginatitel bovenaan in `.page-title` (zie typografie), daaronder eventueel een subtitel in `text-muted-foreground`.
- Grids: `grid gap-4 sm:grid-cols-2 xl:grid-cols-4` voor KPI's; `gap-4` tussen kaarten, `p-5` in kaarten.

---

## 3. Kleur

Regels, niet alleen waarden:

1. **Eén accentkleur.** `--brand` is de enige verzadigde kleur. Gebruik op ≤10% van een scherm: primaire knop, actieve nav, focus-ring, eerste chart-serie, row-hover-streep, accentstrip.
2. **Twee afgeleiden**: `--brand-soft` (zachtere stap, zelfde hue, voor tweede chart-serie) en `--brand-tint` (95% licht, voor badge-achtergronden en hover-wash).
3. **Neutralen zijn koel en getint naar de brand-hue.** Ink, canvas, panel, border, muted: allemaal met een klein beetje chroma in dezelfde hue als brand (koel merk: hue 250/264, warm merk: hue 60).
4. **Status-kleuren** (succes/waarschuwing/fout) altijd als getinte achtergrond + gekleurde tekst, nooit als massief vlak. In dark mode automatisch getemperd via de `.dark .bg-*-50` overrides in `globals.css`.
5. **Dark mode** = near-black, niet donkergrijs-blauw: background `oklch(0.16 0 0)`, card `oklch(0.21 0 0)`, borders `white/10`. Brand blijft dezelfde kleur en wordt het accent op zwart.

Zo vervang je de brand: pas `--brand` aan in `:root`. Soft, tint, het canvas-gradient en de accentstrip worden daarvan afgeleid met `color-mix`. Wil je de neutralen laten meekleuren, pas dan de hue in `--ink`, `--canvas`, `--panel` en `--border` aan.

---

## 4. Typografie

| Rol | Font | Grootte / stijl |
|---|---|---|
| Body | Geist (sans) | 14px (`text-sm`) is de werkgrootte in tabellen en kaarten; 16px basis. |
| Cijfers | Geist Mono of sans met `tabular-nums` | Overal waar getallen in kolommen staan. `.tabular-nums` blurt in privacy-modus. |
| Paginatitel `.page-title` | Display-font (Archivo Black) | `clamp(1.875rem, 2.6vw, 2.625rem)`, `line-height .95`, `letter-spacing -0.04em`. Standaard italic + uppercase. Rustiger: normaal, `clamp(1.6rem, 2.4vw, 2.25rem)`. |
| Kaart- en sectietitel `.section-title` | Sans | `text-sm font-semibold tracking -0.01em`, daaronder eventueel een sublabel in `text-sm text-muted-foreground`. Géén display-font, géén uppercase: die zijn voor `.page-title` en de sidebar-labels. |
| Eyebrow `.eyebrow` | Sans | `11px font-semibold uppercase tracking .08em muted`, voor een groepje binnen een kaart. |
| Sidebar-sectielabel `.nav-section-label` | Display-font | `12px font-semibold uppercase tracking .1em italic text-white/70`. |
| KPI-waarde | Sans | `text-3xl font-bold tracking-tight tabular-nums` |
| Badge / pill | Sans | `text-xs font-semibold px-2 py-0.5 rounded-full` |
| kbd | Mono | `text-[10px] h-5 px-1.5 rounded border bg-muted/50` |

Fonts laden via `next/font/google` met CSS-variabelen (`--font-geist-sans`, `--font-geist-mono`, `--font-display`) en in Tailwind `@theme inline` koppelen aan `--font-sans` / `--font-mono`. Het display-font is het makkelijkste merk-knopje: vervang Archivo Black door wat je eigen site gebruikt.

---

## 5. Vorm, ruimte, beweging

- **Radius**: één `--radius` (`0.875rem` rond, `0.5rem` strak) met vaste verhoudingen: sm ×0.6, md ×0.8, lg ×1, xl ×1.4, 2xl ×1.8. Kaarten `rounded-xl`, knoppen `rounded-lg`/`rounded-full`, nav-items 8px.
- **Borders boven schaduwen**: kaarten hebben `border border-border` en géén schaduw; alleen het paneel en de actieve nav-pill hebben schaduw.
- **Hover**: kaart `hover:border-foreground/20`; rij `.row-hover` krijgt `brand-tint` (60%) + `inset 3px 0 0 brand`. Knoppen 1px "press", geen bounce.
- **Focus**: `outline: 2px solid var(--brand); outline-offset: 2px`.
- **Transities**: 150ms kleur, 200ms drawer, 320ms panel-fade, skeleton-shimmer 1.6s.
- **Iconen**: lucide-react, 15–18px in nav, 16px in knoppen, 20px in KPI-tegels (`size-11 rounded-xl` tegel met getinte achtergrond).
- **Taphoogte**: 40px voor header-controls (`h-10`), 44px minimum op mobiel.

---

## 6. Componenten (voorbeeldregels)

**KPI-kaart** — `bg-card rounded-xl border p-5 flex flex-col`; bovenin icoontegel + titel/sub; `mt-4` waarde + delta-pill; optionele footer-link `-mx-5 -mb-5 px-5 py-3 border-t text-sm text-muted-foreground hover:text-brand` met pijl die 2px meeschuift.

**Primaire knop** — `bg-brand text-white h-9 px-4 rounded-lg font-medium`; ghost `hover:bg-muted`.

**Status-pill** — `text-xs font-semibold px-2 py-0.5 rounded-full` met `bg-emerald-50 text-emerald-700` enz.; dark-mode wordt automatisch gecorrigeerd.

**Tabel** — koppen `text-xs uppercase tracking-wide text-muted-foreground`, rijen `text-sm`, cijferkolommen rechts uitgelijnd + `tabular-nums`, rijen met `.row-hover`.

**DataTable** — bovenstaande opmaak plus sorteren op kolomkop (getallen eerst hoog, tekst eerst A; lege waarden altijd onderaan). Onder 640px wordt elke rij een kaart: eerste kolom is de kop, kolommen met `detail` zitten achter "Meer".

**Filterbalk en PageTabs** — alles wat een weergave bepaalt staat in de URL (`?tab=`, `?periode=`, `?q=`), zodat een link precies dat scherm deelt. De standaardwaarde staat níet in de URL. Een actief filter krijgt `brand-tint`. "Weergaven" bewaart een combinatie onder een naam.

**Bevestigen** — alleen bij acties die je niet kunt terugdraaien. Titel is een vraag, de knop noemt de actie ("Order annuleren", niet "OK"), focus begint op de veilige keuze.

**Sparkline** — richting, geen waarden: `h-7`, lijn 1.75px, vlak 10%. Altijd naast het getal, nooit in plaats daarvan.

**Skeleton** — `.skeleton` shimmer; laad-frames tonen de echte sidebar en header-vorm zodat niets springt.

**Command palette** — `⌘K`/`Ctrl K` of de zoekpill opent zoeken over `NAV_PAGES`; pijltjes, Enter, Escape. Kaart `max-w-lg rounded-2xl` op `bg-black/40 backdrop-blur`, actief item in `brand-tint text-brand`.

**Dropdown, dialoog, toast** — menu `w-56 rounded-xl border bg-popover p-1 shadow-lg`, items `rounded-lg px-2.5 py-2 text-sm`, gevaarlijke actie in rood-tint; dialoog `max-w-md rounded-2xl` met titel, omschrijving en footer met knoppen rechts; toasts rechtsonder, `rounded-xl border bg-card shadow-lg`, 3,5 s, icoon in tone-kleur.

**Tabs en segmented** — tabs onderstreept (`border-b-2 border-brand` op actief, optionele count-pill); segmented `rounded-lg border bg-muted/50 p-0.5` met actieve `bg-card shadow-sm`.

**Lege en foutstaten** — leeg: `border-dashed bg-card/60`, icoontegel `size-12 rounded-xl bg-brand-tint`, titel, één actie. Fout: `bg-red-50 border-red-200`, zelfde opbouw, actie "Opnieuw proberen". Nooit een massief rood vlak.

**Instellingen** — `grid lg:grid-cols-[220px_1fr] gap-6`; links tab-knoppen `rounded-[10px] px-3 py-2 text-sm font-medium` met icoon, actief in `brand-tint text-brand`; op mobiel dezelfde knoppen als horizontale scrollrij. Rechts kaarten met een `Row`-patroon: label + waarde/hint links, control (toggle, knop, segmented) rechts, hairline tussen rijen. Toggle: `h-6 w-11 rounded-full`, aan = `bg-brand`.

**Datumkiezer** — maandgrid maandag-eerst, dagen `h-8 w-8 rounded-full`, gekozen `bg-brand text-white`, vandaag `ring-1 ring-brand/60`, bereik in `brand-tint`.

**Charts (Recharts)** — geen gridlijnen, X-as zonder lijnen (`tick 11px muted`), Y-as verborgen, staven `radius 6`, laatste staaf `var(--brand)` en de rest `var(--brand-soft)`, tooltip als kleine kaart, cursor in `brand-tint` 60%.

**Login** — zelfde dot-grid als het canvas, brand-glow achter de kaart, in dark mode zwart met blauwe puntjes.

---

## 7. Wat je aanpast bij overname

| Wat | Waar | Moeite |
|---|---|---|
| Brandkleur | `:root` → `--brand` (rest is afgeleid) | 1 min |
| Canvas-smaak (brand of ink) | `<html data-canvas="ink">` in `layout.tsx` | 1 min |
| Display-font | `layout.tsx` + `--font-display` | 5 min |
| Radius | `--radius` | 1 min |
| Logo | `components/sidebar.tsx` | 2 min |
| Navigatie | `SECTIONS` in `sidebar.tsx` | per project |
| App-naam in breadcrumb | `app-shell.tsx` | 1 min |
| Basis-fontgrootte | `html { font-size }` | 1 min |

Alles wat níet in deze tabel staat is de stijl zelf. Laat dat staan; dat is precies wat je deelt.
