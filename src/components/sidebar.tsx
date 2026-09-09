"use client";

// components/sidebar.tsx — Cockpit Shell sidebar
// Transparant op desktop (staat direct op het canvas), eigen gradient als
// mobiele drawer. Actief item = massieve witte pill in de paneelkleur.

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Target,
  Package,
  ShoppingCart,
  Ticket,
  IdCard,
  Wine,
  Users,
  Settings,
  Palette,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href?: string;                 // geen href = roadmap-placeholder
  icon: React.ComponentType<{ className?: string }>;
  soon?: boolean;                // toont "Binnenkort" op hover, niet klikbaar
  badgeKey?: string;             // sleutel in `badges`
};
type Section = { key: string; title: string; items: NavItem[] };

// VERVANG: de navigatie van je eigen app. Volgorde: overzicht bovenaan,
// dagelijks werk in het midden, beheer onderaan.
const SECTIONS: Section[] = [
  {
    key: "overview",
    title: "Overzicht",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Doelstellingen", href: "/doelstellingen", icon: Target },
      { label: "Fanshop-orders", href: "/orders", icon: Package, badgeKey: "openOrders" },
    ],
  },
  {
    key: "commercie",
    title: "Commercie",
    items: [
      { label: "Ticketing", href: "/sales", icon: Ticket },
      { label: "Seizoenkaarten", icon: IdCard, soon: true },
      { label: "Hospitality", icon: Wine, soon: true },
      { label: "Fanshop", icon: ShoppingCart, soon: true },
    ],
  },
  {
    key: "admin",
    title: "Beheer",
    items: [
      { label: "Gebruikers", href: "/users", icon: Users },
      { label: "Instellingen", href: "/settings", icon: Settings },
    ],
  },
  {
    key: "kit",
    title: "Design kit",
    items: [{ label: "Stijlgids", href: "/stijlgids", icon: Palette }],
  },
];

export type SidebarBadges = Record<string, number>;

function isActivePath(href: string, pathname: string) {
  // Index-routes alleen exact matchen, anders blijft "Dashboard" altijd actief.
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

function NavRow({ item, pathname, badge }: { item: NavItem; pathname: string; badge?: number }) {
  const Icon = item.icon;
  const active = !!item.href && isActivePath(item.href, pathname);
  const disabled = item.soon || !item.href;

  const content = (
    <div
      title={item.soon ? "Binnenkort beschikbaar" : undefined}
      className={cn(
        "group/row flex items-center gap-3 rounded-[8px] px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-white text-brand shadow-[0_2px_10px_rgba(0,0,0,0.18)]"
          : disabled
            ? "text-white/50 cursor-default"
            : "text-white/70 hover:bg-white/10 hover:text-white",
      )}
    >
      <Icon
        className={cn(
          "size-[16px] shrink-0",
          active ? "text-brand" : disabled ? "text-white/40" : "text-white/60 group-hover/row:text-white",
        )}
      />
      <span className="truncate flex-1">{item.label}</span>
      {item.soon && (
        <span className="hidden group-hover/row:inline text-[9px] font-semibold uppercase tracking-wider text-white/50 shrink-0">
          Binnenkort
        </span>
      )}
      {badge != null && badge > 0 && (
        <span
          className={cn(
            "shrink-0 text-[10px] font-bold tabular-nums px-1.5 min-w-[20px] h-5 rounded-full inline-flex items-center justify-center",
            active ? "bg-brand text-white" : "bg-white text-brand",
          )}
        >
          {badge}
        </span>
      )}
    </div>
  );

  if (disabled) return <li>{content}</li>;
  return (
    <li>
      <Link href={item.href!}>{content}</Link>
    </li>
  );
}

export function Sidebar({
  badges = {},
  mobile = false,
  onClose,
}: {
  badges?: SidebarBadges;
  mobile?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  const wrapperClass = mobile
    ? "sidebar-gradient flex h-full w-full flex-col overflow-hidden text-white"
    : "hidden lg:flex flex-col overflow-hidden bg-transparent text-white";

  const wrapperStyle: React.CSSProperties = mobile
    ? {}
    : {
        // Geen eigen kaart: de sidebar staat direct op het canvas van .page-shell.
        position: "sticky",
        top: 0,
        alignSelf: "flex-start",
        width: 240,
        height: "100vh",
        flexShrink: 0,
        zIndex: 10,
      };

  return (
    <aside className={wrapperClass} style={wrapperStyle}>
      {/* Logo-blok. VERVANG: eigen logo, wit of full-colour op het canvas, ±24–40px hoog.
          Demo: het FC Twente-clublogo (eigendom van FC Twente, hier als fan-referentie). */}
      <div className="flex items-start justify-between px-5 pt-5 pb-5">
        <Link href="/" aria-label="Home" className="inline-flex items-center gap-3">
          <Image src="/fctwente-logo.svg" alt="FC Twente" width={63} height={80} className="h-11 w-auto" priority />
          <span className="flex flex-col leading-none">
            <span
              className="text-[15px] font-semibold uppercase italic tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              FC Twente
            </span>
            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">Cockpit</span>
          </span>
        </Link>
        {mobile && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit navigatie"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="size-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 pb-3 space-y-4 overflow-y-auto">
        {SECTIONS.map((section) => (
          <div key={section.key}>
            <p
              className="px-3 pt-2 pb-1 text-[12px] font-semibold uppercase tracking-[0.1em] italic text-white/70"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {section.title}
            </p>
            <ul className="mt-1 space-y-0.5">
              {section.items.map((item) => (
                <NavRow
                  key={item.label}
                  item={item}
                  pathname={pathname}
                  badge={item.badgeKey ? badges[item.badgeKey] : undefined}
                />
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="px-3 pt-3 border-t border-white/10">
        <p className="text-[11px] text-white/45 text-center pb-2 pt-1 leading-relaxed">
          Cockpit Design Kit
          <span className="mx-1.5 text-white/25">·</span>
          <span className="font-mono">v0.1.0</span>
        </p>
      </div>
    </aside>
  );
}
