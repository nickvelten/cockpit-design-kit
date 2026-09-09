"use client";

// components/settings-client.tsx — instellingen met tabs links, content rechts
// Zelfde opbouw als in de BOXR-cockpit: een smalle tab-kolom (220px) met
// icoon + label, rechts kaarten met rijen. Op mobiel staan de tabs boven de
// content als horizontale, scrollbare rij. Alle data is fictief en lokaal.

import { useState, useSyncExternalStore } from "react";
import { Bell, ExternalLink, History, KeyRound, Plug, Plus, User, UsersRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { Segmented } from "./tabs";
import { toast } from "./toast";
import { USERS } from "@/lib/dummy-data";

type SectionId = "account" | "team" | "integrations" | "notifications" | "api-keys" | "audit";

const SECTIONS: { id: SectionId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "account", label: "Account", icon: User },
  { id: "team", label: "Team", icon: UsersRound },
  { id: "integrations", label: "Integraties", icon: Plug },
  { id: "notifications", label: "Meldingen", icon: Bell },
  { id: "api-keys", label: "API-sleutels", icon: KeyRound },
  { id: "audit", label: "Activiteit", icon: History },
];

export function SettingsClient() {
  const [section, setSection] = useState<SectionId>("account");

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
      {/* Tabs: kolom op desktop, scrollbare rij op mobiel */}
      <aside className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:-mx-5 sm:px-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {SECTIONS.map((s) => {
          const active = section === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSection(s.id)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm font-medium transition-colors lg:w-full",
                active ? "bg-brand-tint text-brand" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
            >
              <s.icon className="size-4 shrink-0" />
              {s.label}
            </button>
          );
        })}
      </aside>

      <div className="min-w-0 space-y-4">
        {section === "account" && <AccountSection />}
        {section === "team" && <TeamSection />}
        {section === "integrations" && <IntegrationsSection />}
        {section === "notifications" && <NotificationsSection />}
        {section === "api-keys" && <ApiKeysSection />}
        {section === "audit" && <AuditSection />}
      </div>
    </div>
  );
}

/* ─────── Bouwstenen ─────── */

function Card({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="p-5">
        <div className="mb-4">
          <h2 className="section-title text-base">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {children}
      </div>
      {footer && <div className="flex items-center justify-end gap-2 border-t border-border px-5 py-3">{footer}</div>}
    </div>
  );
}

function Row({ label, value, hint, right }: { label: string; value?: string; hint?: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0 last:pb-0">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {value && <p className="truncate text-sm text-muted-foreground">{value}</p>}
        {hint && <p className="text-xs text-muted-foreground/70">{hint}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-transparent transition-colors",
        checked ? "bg-brand" : "bg-muted-foreground/30",
      )}
    >
      <span
        className={cn(
          "inline-block size-5 rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-5" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

function LocalToggle({ initial, label }: { initial: boolean; label: string }) {
  const [on, setOn] = useState(initial);
  return (
    <Toggle
      checked={on}
      label={label}
      onChange={(v) => {
        setOn(v);
        toast(v ? `${label}: aan` : `${label}: uit`, { tone: "info", duration: 1800 });
      }}
    />
  );
}

const input =
  "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm placeholder:text-muted-foreground focus-visible:border-brand";
const btnPrimary = "h-9 rounded-lg bg-brand px-4 text-sm font-medium text-white transition-opacity hover:opacity-90";
const btnSecondary = "h-9 rounded-lg border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-muted";
const btnGhost = "h-9 rounded-lg px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted";

/* ─────── Account ─────── */

type ThemeChoice = "light" | "dark" | "system";
const THEME_KEY = "cockpit-theme";
const themeListeners = new Set<() => void>();
const subscribeTheme = (cb: () => void) => {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
};
function readTheme(): ThemeChoice {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === "dark" || raw === "light" || raw === "system") return raw;
  } catch {}
  return "system";
}
const serverTheme = (): ThemeChoice => "system";

function AccountSection() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);
  function setTheme(v: string) {
    const next = v as ThemeChoice;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    const dark = next === "dark" || (next === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
    themeListeners.forEach((l) => l());
  }

  return (
    <>
      <Card
        title="Account"
        subtitle="Je naam en e-mail zoals collega's ze zien."
        footer={
          <>
            <button type="button" className={btnGhost}>
              Annuleren
            </button>
            <button type="button" className={btnPrimary} onClick={() => toast("Account opgeslagen")}>
              Opslaan
            </button>
          </>
        }
      >
        <div className="mb-5 flex items-center gap-4">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand text-lg font-semibold text-white">SB</span>
          <div>
            <p className="font-semibold">Sanne Bos</p>
            <p className="text-sm text-muted-foreground">Beheerder · sinds maart 2024</p>
          </div>
          <button type="button" className={`${btnSecondary} ml-auto`} onClick={() => toast("Foto wijzigen is nog niet beschikbaar in de demo", { tone: "info" })}>
            Foto wijzigen
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Naam</span>
            <input className={input} defaultValue="Sanne Bos" />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">E-mail</span>
            <input className={input} type="email" defaultValue="sanne@voorbeeld.nl" />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Taal</span>
            <select className={input} defaultValue="nl">
              <option value="nl">Nederlands</option>
              <option value="en">English</option>
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Weekstart</span>
            <select className={input} defaultValue="ma">
              <option value="ma">Maandag</option>
              <option value="zo">Zondag</option>
            </select>
          </label>
        </div>
      </Card>

      <Card title="Voorkeuren" subtitle="Gelden alleen voor jou, in deze browser.">
        <Row
          label="Thema"
          hint="Systeem volgt je besturingssysteem."
          right={
            <Segmented
              value={theme}
              onChange={setTheme}
              options={[
                { value: "light", label: "Licht" },
                { value: "dark", label: "Donker" },
                { value: "system", label: "Systeem" },
              ]}
            />
          }
        />
        <Row label="Privacy-modus bij opstarten" hint="Blurt alle cijfers, handig bij schermdelen." right={<LocalToggle initial={false} label="Privacy-modus" />} />
        <Row label="Compacte tabellen" right={<LocalToggle initial={true} label="Compacte tabellen" />} />
      </Card>

      <Card title="Beveiliging">
        <Row label="Wachtwoord" value="Laatst gewijzigd 3 maanden geleden" right={<button type="button" className={btnSecondary}>Wijzigen</button>} />
        <Row label="Tweestapsverificatie" value="Aan, via authenticator-app" right={<LocalToggle initial={true} label="Tweestapsverificatie" />} />
        <Row label="Actieve sessies" value="2 apparaten" right={<button type="button" className={btnGhost} onClick={() => toast("Andere sessies uitgelogd", { tone: "info" })}>Overal uitloggen</button>} />
      </Card>
    </>
  );
}

/* ─────── Team ─────── */

function initials(n: string) {
  return n
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function TeamSection() {
  return (
    <Card
      title="Team"
      subtitle="Wie zichtbaar is in teamvoortgang en doelstellingen."
      footer={
        <button type="button" className={btnPrimary} onClick={() => toast("Uitnodiging verstuurd")}>
          <Plus className="mr-1.5 inline size-3.5" />
          Collega uitnodigen
        </button>
      }
    >
      <ul className="divide-y divide-border">
        {USERS.map((u) => (
          <li key={u.email} className="flex items-center gap-3 py-3">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-xs font-semibold text-white">{initials(u.naam)}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{u.naam}</p>
              <p className="truncate text-xs text-muted-foreground">
                {u.email} · {u.rol}
              </p>
            </div>
            <span className="hidden text-xs text-muted-foreground sm:inline">Zichtbaar</span>
            <LocalToggle initial={u.rol !== "Alleen lezen"} label={`${u.naam} zichtbaar`} />
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ─────── Integraties ─────── */

type IntegrationStatus = "ok" | "warn" | "off";
const INTEGRATIONS: { name: string; desc: string; key: string; status: IntegrationStatus }[] = [
  { name: "Ticketing", desc: "Kaartverkoop en seizoenkaarten, elke 15 minuten.", key: "TICKETING_API_KEY", status: "ok" },
  { name: "Fanshop (Shopify)", desc: "Orders, voorraad en omzet.", key: "SHOPIFY_ACCESS_TOKEN", status: "ok" },
  { name: "Boekhouding", desc: "Facturen en betalingen, dagelijks om 06:00.", key: "EXACT_CLIENT_SECRET", status: "warn" },
  { name: "Slack", desc: "Meldingen in #cockpit.", key: "SLACK_WEBHOOK_URL", status: "off" },
];
const STATUS: Record<IntegrationStatus, { label: string; cls: string }> = {
  ok: { label: "Verbonden", cls: "bg-emerald-50 text-emerald-700" },
  warn: { label: "Token verloopt", cls: "bg-amber-50 text-amber-700" },
  off: { label: "Niet ingesteld", cls: "bg-muted text-muted-foreground" },
};

function IntegrationsSection() {
  return (
    <Card title="Integraties" subtitle="Sleutels staan in de omgeving, niet in de database. Hier zie je alleen de status.">
      <ul className="divide-y divide-border">
        {INTEGRATIONS.map((i) => (
          <li key={i.name} className="flex items-center justify-between gap-4 py-3.5">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold">{i.name}</p>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS[i.status].cls}`}>{STATUS[i.status].label}</span>
              </div>
              <p className="text-sm text-muted-foreground">{i.desc}</p>
              <p className="mt-0.5 font-mono text-xs text-muted-foreground/60">{i.key}</p>
            </div>
            <button type="button" className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
              Openen
              <ExternalLink className="size-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ─────── Meldingen ─────── */

function NotificationsSection() {
  return (
    <>
      <Card title="Slack" subtitle="Directe meldingen in #cockpit.">
        <Row label="Kaartverkoop onder verwachting" hint="48 uur voor de wedstrijd, onder 85%." right={<LocalToggle initial={true} label="Kaartverkoop onder verwachting" />} />
        <Row label="Fanshop-order boven € 500" right={<LocalToggle initial={true} label="Grote order" />} />
        <Row label="Open orders ouder dan 24 uur" right={<LocalToggle initial={false} label="Oude orders" />} />
        <Row label="Integratie offline" right={<LocalToggle initial={true} label="Integratie offline" />} />
      </Card>
      <Card title="E-mail" subtitle="Samenvattingen op vaste momenten.">
        <Row label="Dagelijkse omzet" hint="Elke ochtend om 07:00." right={<LocalToggle initial={true} label="Dagelijkse omzet" />} />
        <Row label="Wekelijks managementrapport" hint="Maandag 08:00." right={<LocalToggle initial={true} label="Weekrapport" />} />
        <Row label="Maandafsluiting" hint="De 1e van de maand." right={<LocalToggle initial={false} label="Maandafsluiting" />} />
      </Card>
    </>
  );
}

/* ─────── API-sleutels ─────── */

const KEYS = [
  { name: "Dashboard-TV (persruimte)", masked: "ck_live_••••••••••••7f2a", created: "12 mrt 2026", last: "vandaag" },
  { name: "Rapportage-export", masked: "ck_live_••••••••••••c19d", created: "4 jan 2026", last: "3 dagen geleden" },
];

function ApiKeysSection() {
  return (
    <Card
      title="API-sleutels"
      subtitle="Voor koppelingen die data uit de cockpit lezen."
      footer={
        <button type="button" className={btnPrimary} onClick={() => toast("Nieuwe sleutel aangemaakt; hij wordt één keer getoond", { tone: "info" })}>
          <Plus className="mr-1.5 inline size-3.5" />
          Nieuwe sleutel
        </button>
      }
    >
      <ul className="divide-y divide-border">
        {KEYS.map((k) => (
          <li key={k.name} className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-medium">{k.name}</p>
              <p className="truncate font-mono text-xs tabular-nums text-muted-foreground">{k.masked}</p>
              <p className="text-xs text-muted-foreground/70">
                Aangemaakt {k.created} · laatst gebruikt {k.last}
              </p>
            </div>
            <button type="button" className="shrink-0 text-sm font-medium text-red-700 hover:underline" onClick={() => toast(`Sleutel "${k.name}" ingetrokken`, { tone: "error" })}>
              Intrekken
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ─────── Activiteit ─────── */

const AUDIT = [
  { who: "Sanne Bos", what: "Melding 'Kaartverkoop onder verwachting' aangezet", when: "Vandaag 09:12" },
  { who: "Tom Wesselink", what: "Doelstelling 'Seizoenkaarten 2026/27' verhoogd van 24.000 naar 25.000", when: "Gisteren 16:40" },
  { who: "Femke Kuipers", what: "Daan Mulder uitgenodigd (Alleen lezen)", when: "3 sep 11:05" },
  { who: "Sanne Bos", what: "API-sleutel 'Rapportage-export' aangemaakt", when: "4 jan 09:30" },
];

function AuditSection() {
  return (
    <Card title="Activiteit" subtitle="Wie wat wanneer heeft gewijzigd.">
      <ul className="divide-y divide-border">
        {AUDIT.map((a, i) => (
          <li key={i} className="flex items-start justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="text-sm">
                <span className="font-medium">{a.who}</span> <span className="text-muted-foreground">{a.what}</span>
              </p>
            </div>
            <time className="shrink-0 text-xs tabular-nums text-muted-foreground/70">{a.when}</time>
          </li>
        ))}
      </ul>
    </Card>
  );
}
