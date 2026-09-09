import { AppShell } from "@/components/app-shell";
import { BADGES } from "@/lib/dummy-data";

export const metadata = { title: "Instellingen" };

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 sm:grid-cols-3 sm:items-start">
      <span className="text-sm font-medium pt-2">
        {label}
        {hint && <span className="block text-xs text-muted-foreground font-normal">{hint}</span>}
      </span>
      <div className="sm:col-span-2">{children}</div>
    </label>
  );
}

const input = "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm placeholder:text-muted-foreground focus-visible:border-brand";

export default function SettingsPage() {
  return (
    <AppShell title="Instellingen" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Instellingen</h1>
        <p className="mt-2 text-sm text-muted-foreground">Formulierpatroon: label links, veld rechts, één primaire knop.</p>
      </div>

      <form className="bg-card rounded-xl border border-border divide-y divide-border max-w-3xl">
        <div className="p-5 space-y-5">
          <div className="section-title">Organisatie</div>
          <Field label="Naam" hint="Zichtbaar in de breadcrumb">
            <input className={input} defaultValue="FC Twente" />
          </Field>
          <Field label="E-mail voor meldingen">
            <input className={input} type="email" defaultValue="cockpit@voorbeeld.nl" />
          </Field>
          <Field label="Valuta">
            <select className={input} defaultValue="EUR">
              <option value="EUR">Euro (€)</option>
              <option value="USD">Dollar ($)</option>
            </select>
          </Field>
        </div>
        <div className="p-5 space-y-5">
          <div className="section-title">Voorkeuren</div>
          <Field label="Weekstart">
            <select className={input} defaultValue="ma">
              <option value="ma">Maandag</option>
              <option value="zo">Zondag</option>
            </select>
          </Field>
          <Field label="Privacy-modus" hint="Blur cijfers bij schermdelen">
            <div className="flex items-center gap-2 pt-2 text-sm">
              <input type="checkbox" className="size-4 accent-brand" defaultChecked />
              <span>Aan bij opstarten</span>
            </div>
          </Field>
        </div>
        <div className="p-5 flex items-center justify-end gap-2">
          <button type="button" className="h-9 px-4 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors">
            Annuleren
          </button>
          <button type="button" className="h-9 px-4 rounded-lg bg-brand text-white text-sm font-medium hover:opacity-90 transition-opacity">
            Opslaan
          </button>
        </div>
      </form>
    </AppShell>
  );
}
