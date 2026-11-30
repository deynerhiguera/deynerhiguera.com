import type { Metadata, Viewport } from "next";

import { AskResume } from "@/components/assistant/AskResume";
import { CrewDirector } from "@/components/crew/CrewDirector";
import { crewInitScript } from "@/components/crew/initScript";
import { InlineScript } from "@/components/InlineScript";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { themeInitScript } from "@/components/theme/theme";
import { locales } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { assistantEnabled } from "@/lib/assistant/config";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

import { fontVariables } from "../fonts";
import "../globals.css";

// Any other value is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dictionary } = await getI18n();

  return {
    metadataBase: new URL(site.url),
    ...pageMetadata({
      locale,
      path: "/",
      title: dictionary.meta.title,
      description: dictionary.meta.description,
    }),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const { locale, dictionary } = await getI18n();

  return (
    // The theme script edits <html> before React hydrates.
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <InlineScript html={themeInitScript} />
        <InlineScript html={crewInitScript} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#content"
          className="sr-only z-50 bg-accent px-4 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {dictionary.a11y.skipToContent}
        </a>
        {/* Early in the tab order, so "Skip animation" is quick to reach. */}
        <CrewDirector skipLabel={dictionary.crew.skip} />
        <SiteHeader locale={locale} dictionary={dictionary} />
        <main id="content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter dictionary={dictionary} />
        {assistantEnabled(process.env) && (
          <AskResume locale={locale} labels={dictionary.assistant} />
        )}
      </body>
    </html>
  );
}
