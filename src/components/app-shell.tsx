"use client";

// components/app-shell.tsx — Cockpit Shell
// Canvas + sidebar + zwevend paneel + header. Onder 1024px wordt de sidebar
// een drawer met backdrop, Escape sluit, body-scroll lock, focus terug naar
// de hamburger. ⌘K opent de command palette; rechtsboven thema en gebruiker.
//
// Gebruik per pagina:
//   <AppShell title="Dashboard" badges={{ openOrders: 3 }}>
//     <h1 className="page-title">Dashboard</h1>
//     ...
//   </AppShell>

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, LogOut, Menu, Moon, Search, Settings, Sun, UserCog } from "lucide-react";
import { Sidebar, type SidebarBadges } from "./sidebar";
import { CommandPalette } from "./command-palette";
import { DropdownMenu } from "./dropdown-menu";
import { Toaster, toast } from "./toast";

const APP_NAME = "FC Twente"; // VERVANG: verschijnt in de breadcrumb
const THEME_KEY = "cockpit-theme"; // zelfde sleutel als in layout.tsx

// Het platform is pas in de browser bekend. Op de server (en tijdens hydratie)
// is het null, zodat de eerste client-render gelijk is aan de server-HTML.
const noopSubscribe = () => () => {};
const getPlatform = (): boolean | null => /Mac|iPhone|iPad/.test(navigator.platform);
const getServerPlatform = (): boolean | null => null;

// Thema-status leeft in de DOM (class "dark" op <html>), gezet door het
// bootstrap-script in layout.tsx. Hier lezen we hem via useSyncExternalStore,
// zodat er geen setState in een effect nodig is.
const themeListeners = new Set<() => void>();
const subscribeTheme = (cb: () => void) => {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
};
const getDark = () => document.documentElement.classList.contains("dark");
const getServerDark = () => false;

const iconButton =
  "h-10 w-10 rounded-full border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground inline-flex items-center justify-center transition-colors shrink-0";

function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, getDark, getServerDark);
  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
    themeListeners.forEach((l) => l());
  }
  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Licht thema" : "Donker thema"} className={iconButton}>
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AppShell({
  title,
  badges,
  userName = "Gebruiker",
  children,
}: {
  title: string;
  badges?: SidebarBadges;
  userName?: string;
  children: React.ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const isMac = useSyncExternalStore(noopSubscribe, getPlatform, getServerPlatform);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Drawer sluiten bij navigatie: state bijstellen op een veranderde waarde,
  // dus tijdens het renderen en niet in een effect.
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setDrawerOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    const hamburger = hamburgerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      hamburger?.focus();
    };
  }, [drawerOpen]);

  const close = useCallback(() => setDrawerOpen(false), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  return (
    <div className="page-shell">
      <Sidebar badges={badges} />

      {/* Mobiele drawer */}
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        role={drawerOpen ? "dialog" : undefined}
        aria-modal={drawerOpen ? "true" : undefined}
        aria-label="Navigatie"
        className={`fixed inset-y-0 left-0 z-50 w-[min(18rem,80vw)] transform shadow-xl transition-transform duration-200 lg:hidden ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar badges={badges} mobile onClose={close} />
      </div>

      <div className="page-panel">
        <header className="flex h-[68px] shrink-0 items-center justify-between gap-3 px-4 sm:px-5 lg:px-7">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigatie"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <nav className="flex min-w-0 items-center gap-1.5 text-sm">
              <span className="hidden truncate text-muted-foreground md:inline">{APP_NAME}</span>
              <ChevronRight className="hidden size-3.5 shrink-0 text-muted-foreground/50 md:block" />
              <span className="truncate font-semibold text-foreground">{title}</span>
            </nav>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2 md:max-w-xl">
            {/* Zoekpill: opent de command palette (⌘K) */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden h-10 flex-1 items-center gap-2 rounded-full border border-border bg-card pl-4 pr-2 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted/50 md:flex"
            >
              <Search className="size-4 text-muted-foreground/70" />
              <span className="flex-1 truncate text-left">Zoeken…</span>
              <kbd
                className="hidden h-5 items-center rounded border border-border bg-muted/50 px-1.5 font-mono text-[10px] text-muted-foreground sm:inline-flex"
                suppressHydrationWarning
              >
                {isMac ? "⌘" : "Ctrl"}K
              </kbd>
            </button>
            <button type="button" onClick={() => setPaletteOpen(true)} aria-label="Zoeken" className={`${iconButton} md:hidden`}>
              <Search className="size-4" />
            </button>

            <ThemeToggle />

            {/* User-pill: zelfde ronding als de knoppen ernaast */}
            <DropdownMenu
              label={`Account van ${userName}`}
              className="flex h-10 items-center gap-2 rounded-full border border-border bg-card pl-1 pr-2.5 text-sm transition-colors hover:bg-muted"
              trigger={
                <>
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                    {initialsOf(userName)}
                  </span>
                  <span className="hidden max-w-[10rem] truncate font-medium sm:inline">{userName}</span>
                  <ChevronDown className="hidden size-3.5 text-muted-foreground sm:block" />
                </>
              }
              items={[
                { label: "Profiel", icon: UserCog, onSelect: () => toast("Profiel is nog niet beschikbaar in de demo", { tone: "info" }) },
                { label: "Instellingen", icon: Settings, href: "/settings" },
                { label: "Uitloggen", icon: LogOut, href: "/login", tone: "danger", separatorBefore: true },
              ]}
            />
          </div>
        </header>

        <main className="flex-1 space-y-6 overflow-y-auto px-4 py-6 sm:px-5 lg:px-7">{children}</main>
      </div>

      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <Toaster />
    </div>
  );
}
