// src/app/layout.tsx — Cockpit Shell root layout
// Fonts via next/font, thema- en brand-bootstrap vóór de eerste paint (geen flits).

import type { Metadata } from "next";
import { Geist, Geist_Mono, Archivo_Black } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

// VERVANG: het display-font is het makkelijkste merk-knopje. Neem wat je
// website gebruikt. Archivo Black heeft één gewicht, vandaar weight: "400".
const display = Archivo_Black({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "FC Twente Cockpit", template: "%s · FC Twente Cockpit" }, // VERVANG
  description: "Demo van de Cockpit Design Kit in FC Twente-branding: sidebar op gekleurd canvas, zwevend contentpaneel. Fictieve data.",
};

// Sleutels in localStorage. VERVANG per app zodat twee cockpits op localhost
// elkaar niet in de weg zitten. `cockpit-brand` is alleen voor de demo-picker.
// Querystring-overrides (?theme=dark, ?preset=homan) zijn er voor screenshots.
const THEME_KEY = "cockpit-theme";
const BRAND_KEY = "cockpit-brand";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var d = document.documentElement;
                var q = new URLSearchParams(location.search);
                var t = q.get('theme') || localStorage.getItem('${THEME_KEY}') || 'system';
                var dark = t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                if (dark) d.classList.add('dark');
                var b = JSON.parse(localStorage.getItem('${BRAND_KEY}') || 'null');
                if (b && !q.get('preset')) {
                  if (b.brand) d.style.setProperty('--brand', b.brand);
                  if (b.radius) d.style.setProperty('--radius', b.radius);
                  if (b.canvas === 'ink') d.setAttribute('data-canvas', 'ink');
                  if (b.preset) d.setAttribute('data-preset', b.preset);
                }
                if (q.get('preset') === 'homan') {
                  d.style.setProperty('--brand', '#E21821');
                  d.style.setProperty('--radius', '0.5rem');
                  d.setAttribute('data-canvas', 'ink');
                  d.setAttribute('data-preset', 'homan');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
