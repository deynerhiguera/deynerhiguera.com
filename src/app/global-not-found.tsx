import type { Metadata } from "next";

import { site } from "@/lib/site";

import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "404 | Deyner Higuera",
  description: "Page not found. Página no encontrada.",
};

// Unmatched URLs have no language, so this page speaks both.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="antialiased">
        <main className="frame flex min-h-dvh flex-col justify-center gap-6">
          <p className="text-[clamp(7rem,30vw,16rem)] leading-none font-extrabold text-accent">404</p>
          <h1 className="text-4xl font-extrabold uppercase md:text-6xl">Page not found</h1>
          <p lang="es" className="text-xl text-muted">
            Página no encontrada
          </p>
          <p>
            {/* A full page load, because this page sits outside the app layout. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="cta-space-btn">
              Back to home
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
