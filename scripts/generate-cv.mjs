// Prints /cv to PDF with a local Chrome. Run after `npm run build`.
import { execFile, spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { promisify } from "node:util";

import { cvSourcesHash, hashFile } from "./cv-sources.mjs";

const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 3199;
const pages = [
  ["en", "/cv"],
  ["es", "/es/cv"],
];

const server = spawn("node_modules/.bin/next", ["start", "-p", String(port)], { stdio: "ignore" });

try {
  const origin = `http://localhost:${port}`;
  for (let attempt = 0; ; attempt += 1) {
    if ((await fetch(`${origin}/cv`).catch(() => null))?.ok) break;
    if (attempt === 60) throw new Error("The server did not start. Run `npm run build` first.");
    await wait(250);
  }

  mkdirSync("public/downloads", { recursive: true });
  for (const [locale, path] of pages) {
    const file = `public/downloads/Deyner-Higuera-CV-${locale.toUpperCase()}.pdf`;
    await promisify(execFile)(chrome, [
      "--headless=new",
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${file}`,
      `${origin}${path}`,
    ]);
    console.log(`wrote ${file}`);
  }
  writeFileSync(hashFile, `${cvSourcesHash()}\n`);
} finally {
  server.kill();
}
