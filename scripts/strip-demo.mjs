#!/usr/bin/env node
// scripts/strip-demo.mjs — maak van de demo een lege starter
//
//   npm run strip-demo -- --name "Mijn Cockpit" --brand "#4F46E5"
//
// Verwijdert de demo-pagina's, de brand-picker, de dummy-data en het
// FC Twente-logo. Zet naam en brandkleur. Laat de kit zelf (globals.css,
// layout, shell, sidebar, componenten) intact. Draai dit één keer, direct
// na het klonen, en commit het resultaat.

import { rmSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, arr) => {
    if (a.startsWith("--")) acc.push([a.slice(2), arr[i + 1] && !arr[i + 1].startsWith("--") ? arr[i + 1] : "true"]);
    return acc;
  }, []),
);
const NAME = args.name ?? "Cockpit";
const BRAND = args.brand ?? "#4F46E5";
const root = resolve(process.cwd());
const p = (...s) => resolve(root, ...s);

function edit(file, pairs) {
  let s = readFileSync(p(file), "utf8");
  for (const [a, b] of pairs) {
    if (typeof a === "string" && !s.includes(a)) {
      console.warn(`  ! niet gevonden in ${file}: ${a.slice(0, 50)}`);
      continue;
    }
    s = s.replace(a, b);
  }
  writeFileSync(p(file), s);
  console.log(`  ~ ${file}`);
}
function remove(rel) {
  if (!existsSync(p(rel))) return;
  rmSync(p(rel), { recursive: true, force: true });
  console.log(`  - ${rel}`);
}

console.log(`Starter maken: "${NAME}" met brandkleur ${BRAND}\n`);

// 1. Demo weg
for (const d of ["orders", "doelstellingen", "users", "sales", "settings", "stijlgids", "login"]) remove(`src/app/${d}`);
for (const f of ["brand-picker.tsx", "match-card.tsx", "revenue-chart.tsx", "orders-client.tsx", "stijlgids-demos.tsx", "settings-client.tsx"]) remove(`src/components/${f}`);
remove("src/lib/dummy-data.ts");
remove("public/fctwente-logo.svg");
remove("public/r");
remove("registry.json");
remove("docs");
remove("scripts");

// 2. Naam en kleur
edit("src/app/globals.css", [[/--brand: #[0-9A-Fa-f]{6};[^\n]*/, `--brand: ${BRAND};`]]);
edit("src/components/app-shell.tsx", [[/const APP_NAME = "[^"]*";/, `const APP_NAME = "${NAME}";`]]);
edit("src/app/layout.tsx", [
  [/title: \{ default: "[^"]*", template: "[^"]*" \},[^\n]*/, `title: { default: "${NAME}", template: "%s · ${NAME}" },`],
  [/description: "[^"]*",/, `description: "${NAME}",`],
]);

// 3. Sidebar: generiek logo en wordmark
edit("src/components/sidebar.tsx", [
  [/<Image src="\/fctwente-logo\.svg"[^>]*\/>/, `<Image src="/logo-white.svg" alt="${NAME}" width={112} height={26} className="h-6 w-auto" priority />`],
  [/<span className="flex flex-col leading-none">[\s\S]*?<\/span>\s*<\/span>\n/, ""],
]);

// 4. Navigatie en startpagina
writeFileSync(
  p("src/lib/nav.ts"),
  `// Eén navigatiebron voor sidebar én command palette.
import { LayoutDashboard, Settings } from "lucide-react";

export type NavItem = {
  label: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  soon?: boolean;
  badgeKey?: string;
  keywords?: string;
};
export type NavSection = { key: string; title: string; items: NavItem[] };

export const NAV: NavSection[] = [
  { key: "overview", title: "Overzicht", items: [{ label: "Dashboard", href: "/", icon: LayoutDashboard }] },
  { key: "admin", title: "Beheer", items: [{ label: "Instellingen", href: "/settings", icon: Settings, soon: true }] },
];

export const NAV_PAGES = NAV.flatMap((s) =>
  s.items
    .filter((i) => i.href && !i.soon)
    .map((i) => ({ label: i.label, href: i.href!, icon: i.icon, section: s.title, keywords: i.keywords ?? "" })),
);
`,
);
writeFileSync(
  p("src/app/page.tsx"),
  `import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";

export default function Page() {
  return (
    <AppShell title="Dashboard">
      <div>
        <h1 className="page-title">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Je eerste pagina. Bouw hier verder met KpiCard, tabellen en kaarten.</p>
      </div>
      <EmptyState icon={Sparkles} title="Nog leeg" description="Voeg je eerste KPI's toe in src/app/page.tsx." />
    </AppShell>
  );
}
`,
);
console.log("  ~ src/lib/nav.ts, src/app/page.tsx");

// 5. package.json: scripts opschonen
const pkg = JSON.parse(readFileSync(p("package.json"), "utf8"));
delete pkg.scripts["strip-demo"];
delete pkg.scripts.registry;
delete pkg.scripts.screenshots;
pkg.scripts.build = "next build";
pkg.name = NAME.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "cockpit";
delete pkg.dependencies.recharts;
writeFileSync(p("package.json"), JSON.stringify(pkg, null, 2) + "\n");
console.log("  ~ package.json\n");

console.log("Klaar. Volgende stappen:\n  1. npm install\n  2. Zet je logo op public/logo-white.svg\n  3. Vul src/lib/nav.ts en bouw pagina's met <AppShell>\n  4. Verwijder dit script uit je repo als je het niet meer nodig hebt");
