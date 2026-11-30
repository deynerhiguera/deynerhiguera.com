import type { Metadata } from "next";

import { InlineScript } from "@/components/InlineScript";
import { themeInitScript } from "@/components/theme/theme";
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
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <InlineScript html={themeInitScript} />
      </head>
      <body className="antialiased">
        <main className="frame flex min-h-dvh flex-col justify-center gap-6">
          <p className="text-9xl text-accent-text display">404</p>
          <h1 className="text-4xl display md:text-6xl">Page not found</h1>
          <p lang="es" className="text-xl text-muted">
            Página no encontrada
          </p>
          <p>
            {/* A full page load, because this page sits outside the app layout. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="font-semibold text-accent-text underline">
              Back to home
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
