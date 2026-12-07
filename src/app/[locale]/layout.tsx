import type { Metadata, Viewport } from "next";

import { AskResume } from "@/components/assistant/AskResume";
import { InlineScript } from "@/components/InlineScript";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Ambient } from "@/components/motion/Ambient";
import { MotionRuntime, motionInitScript } from "@/components/motion/MotionRuntime";
import { ScrollTop } from "@/components/ui/ScrollTop";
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
  themeColor: "#090917",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const { locale, dictionary } = await getI18n();

  return (
    // The motion script edits <html> before React hydrates.
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <InlineScript html={motionInitScript} />
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-clip antialiased">
        <a
          href="#content"
          className="sr-only z-[9500] bg-accent px-4 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {dictionary.a11y.skipToContent}
        </a>
        <SiteHeader locale={locale} dictionary={dictionary} />
        <main id="content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} dictionary={dictionary} />
        <ScrollTop label={dictionary.a11y.scrollTop} />
        <Ambient logo="< Deyner />" />
        <MotionRuntime />
        {assistantEnabled(process.env) && (
          <AskResume locale={locale} labels={dictionary.assistant} />
        )}
      </body>
    </html>
  );
}
