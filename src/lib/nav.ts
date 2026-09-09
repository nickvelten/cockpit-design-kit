// Eén navigatiebron voor sidebar én command palette.
// VERVANG: de navigatie van je eigen app. Volgorde: overzicht bovenaan,
// dagelijks werk in het midden, beheer onderaan.

import {
  LayoutDashboard,
  Target,
  Package,
  Ticket,
  IdCard,
  Wine,
  ShoppingCart,
  Users,
  Settings,
  Palette,
} from "lucide-react";

export type NavItem = {
  label: string;
  href?: string;                 // geen href = roadmap-placeholder
  icon: React.ComponentType<{ className?: string }>;
  soon?: boolean;                // toont "Binnenkort" op hover, niet klikbaar
  badgeKey?: string;             // sleutel in `badges`
  keywords?: string;             // extra zoektermen voor de command palette
};
export type NavSection = { key: string; title: string; items: NavItem[] };

export const NAV: NavSection[] = [
  {
    key: "overview",
    title: "Overzicht",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard, keywords: "home start" },
      { label: "Doelstellingen", href: "/doelstellingen", icon: Target, keywords: "kpi targets voortgang" },
      { label: "Fanshop-orders", href: "/orders", icon: Package, badgeKey: "openOrders", keywords: "bestellingen webshop" },
    ],
  },
  {
    key: "commercie",
    title: "Commercie",
    items: [
      { label: "Ticketing", href: "/sales", icon: Ticket, keywords: "kaarten wedstrijd" },
      { label: "Seizoenkaarten", icon: IdCard, soon: true },
      { label: "Hospitality", icon: Wine, soon: true },
      { label: "Fanshop", icon: ShoppingCart, soon: true },
    ],
  },
  {
    key: "admin",
    title: "Beheer",
    items: [
      { label: "Gebruikers", href: "/users", icon: Users, keywords: "team toegang rollen" },
      { label: "Instellingen", href: "/settings", icon: Settings, keywords: "voorkeuren organisatie" },
    ],
  },
  {
    key: "kit",
    title: "Design kit",
    items: [{ label: "Stijlgids", href: "/stijlgids", icon: Palette, keywords: "design tokens componenten kleuren" }],
  },
];

/** Alle bereikbare pagina's, plat, voor zoeken. */
export const NAV_PAGES = NAV.flatMap((s) =>
  s.items
    .filter((i) => i.href && !i.soon)
    .map((i) => ({ label: i.label, href: i.href!, icon: i.icon, section: s.title, keywords: i.keywords ?? "" })),
);
