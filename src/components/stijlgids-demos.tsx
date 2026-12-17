"use client";

// components/stijlgids-demos.tsx — interactieve voorbeelden voor de stijlgids
// Alleen demo; niet onderdeel van de kit zelf.

import { useState } from "react";
import { ChevronDown, Inbox, LogOut, RefreshCw, Settings, UserCog } from "lucide-react";
import { useConfirm } from "./confirm-dialog";
import { Dialog } from "./dialog";
import { DropdownMenu } from "./dropdown-menu";
import { EmptyState } from "./empty-state";
import { ErrorState } from "./error-state";
import { MiniCalendar } from "./mini-calendar";
import { Sparkline } from "./sparkline";
import { Segmented, Tabs } from "./tabs";
import { toast } from "./toast";

const btnPrimary = "h-9 rounded-lg bg-brand px-4 text-sm font-medium text-white hover:opacity-90 transition-opacity";
const btnSecondary = "h-9 rounded-lg border border-border bg-card px-4 text-sm font-medium hover:bg-muted transition-colors";

export function StatesDemo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <EmptyState
        icon={Inbox}
        title="Nog geen orders"
        description="Zodra de eerste bestelling binnenkomt, verschijnt hij hier."
        action={
          <button type="button" className={btnPrimary}>
            Order aanmaken
          </button>
        }
      />
      <ErrorState
        description="De koppeling met de webshop gaf geen antwoord. De cijfers hierboven zijn van 09:12."
        action={
          <button type="button" className={btnSecondary} onClick={() => toast("Opnieuw geladen", { tone: "info" })}>
            <RefreshCw className="mr-2 inline size-3.5" />
            Opnieuw proberen
          </button>
        }
      />
    </div>
  );
}

export function InteractiveDemo() {
  const { confirm, confirmDialog } = useConfirm();
  const [tab, setTab] = useState("open");
  const [view, setView] = useState("lijst");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(undefined);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-6 rounded-xl border border-border bg-card p-5">
        <div>
          <div className="section-title">Tabs</div>
          <Tabs
            className="mt-3"
            value={tab}
            onChange={setTab}
            tabs={[
              { value: "open", label: "Open", count: 12 },
              { value: "wacht", label: "Wacht op betaling", count: 2 },
              { value: "verzonden", label: "Verzonden" },
            ]}
          />
          <p className="mt-3 text-sm text-muted-foreground">Actief: {tab}</p>
        </div>

        <div>
          <div className="section-title">Segmented</div>
          <div className="mt-3">
            <Segmented
              value={view}
              onChange={setView}
              options={[
                { value: "lijst", label: "Lijst" },
                { value: "kaarten", label: "Kaarten" },
                { value: "kalender", label: "Kalender" },
              ]}
            />
          </div>
        </div>

        <div>
          <div className="section-title">Dropdown, dialoog, toast</div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <DropdownMenu
              label="Acties"
              className={`${btnSecondary} inline-flex items-center gap-2`}
              trigger={
                <>
                  Acties <ChevronDown className="size-4 opacity-60" />
                </>
              }
              items={[
                { label: "Profiel", icon: UserCog, onSelect: () => toast("Profiel geopend", { tone: "info" }) },
                { label: "Instellingen", icon: Settings, href: "/settings" },
                { label: "Uitloggen", icon: LogOut, href: "/login", tone: "danger", separatorBefore: true },
              ]}
            />
            <button type="button" className={btnSecondary} onClick={() => setDialogOpen(true)}>
              Open dialoog
            </button>
            <button type="button" className={btnPrimary} onClick={() => toast("Wijzigingen opgeslagen")}>
              Toon toast
            </button>
            <button
              type="button"
              className={btnSecondary}
              onClick={async () => {
                if (await confirm({ title: "Rapport verwijderen?", description: "Dit kan niet ongedaan worden gemaakt.", danger: true })) toast("Rapport verwijderd", { tone: "info" });
              }}
            >
              Bevestigen
            </button>
            <button
              type="button"
              className="h-9 rounded-lg bg-red-50 px-4 text-sm font-medium text-red-700"
              onClick={() => toast("Opslaan mislukt, probeer het opnieuw", { tone: "error" })}
            >
              Fout-toast
            </button>
          </div>
        </div>

        <div>
          <div className="section-title">Sparkline</div>
          <div className="mt-3 flex items-center gap-6">
            <Sparkline values={[12, 14, 13, 17, 16, 21, 24]} label="Stijgende trend" className="text-brand" />
            <Sparkline values={[24, 22, 23, 18, 19, 15, 14]} label="Dalende trend" className="text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="section-title">Datumkiezer</div>
        <p className="mt-1 text-sm text-muted-foreground">
          {date ? `Gekozen: ${date.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" })}` : "Kies een dag."}
        </p>
        <div className="mt-3">
          <MiniCalendar value={date} onChange={setDate} />
        </div>
      </div>

      {confirmDialog}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Order annuleren?"
        description="De klant krijgt automatisch een bericht en het bedrag wordt teruggestort."
        footer={
          <>
            <button type="button" className="h-9 rounded-lg px-4 text-sm font-medium text-muted-foreground hover:bg-muted" onClick={() => setDialogOpen(false)}>
              Behouden
            </button>
            <button
              type="button"
              className="h-9 rounded-lg bg-red-600 px-4 text-sm font-medium text-white hover:opacity-90"
              onClick={() => {
                setDialogOpen(false);
                toast("Order #48210 geannuleerd", { tone: "info" });
              }}
            >
              Annuleren
            </button>
          </>
        }
      >
        Order <span className="font-mono text-muted-foreground">#48210</span> van J. ter Haar, € 89,95. Deze actie kan niet ongedaan worden gemaakt.
      </Dialog>
    </div>
  );
}
