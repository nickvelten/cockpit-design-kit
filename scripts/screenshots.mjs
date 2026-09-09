#!/usr/bin/env node
// scripts/screenshots.mjs — README-screenshots met headless Chrome
//
//   npm run screenshots            (verwacht een draaiende server op :3456)
//   BASE=https://cockpit-design-kit.vercel.app npm run screenshots
//
// Schrijft docs/screenshot-{light,dark,mobile,login}.png.

import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.BASE ?? "http://localhost:3456";
const CHROME =
  process.env.CHROME ??
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome");

const shots = [
  { name: "light", url: "/", size: "1440,900" },
  { name: "dark", url: "/?theme=dark", size: "1440,900" },
  { name: "stijlgids", url: "/stijlgids", size: "1440,900" },
  { name: "mobile", url: "/", size: "390,844" },
  { name: "login", url: "/login", size: "1440,900" },
];

mkdirSync(resolve("docs"), { recursive: true });
for (const s of shots) {
  const out = resolve("docs", `screenshot-${s.name}.png`);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${s.size}`,
      `--screenshot=${out}`,
      "--virtual-time-budget=4000",
      `${BASE}${s.url}`,
    ],
    { stdio: "ignore" },
  );
  console.log(`  ✓ docs/screenshot-${s.name}.png`);
}
