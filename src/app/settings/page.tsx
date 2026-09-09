import { AppShell } from "@/components/app-shell";
import { SettingsClient } from "@/components/settings-client";
import { BADGES } from "@/lib/dummy-data";

export const metadata = { title: "Instellingen" };

export default function SettingsPage() {
  return (
    <AppShell title="Instellingen" badges={BADGES} userName="Sanne Bos">
      <div>
        <h1 className="page-title">Instellingen</h1>
        <p className="mt-2 text-sm text-muted-foreground">Tabs links, kaarten met rijen rechts. Op mobiel schuiven de tabs boven de content.</p>
      </div>
      <SettingsClient />
    </AppShell>
  );
}
