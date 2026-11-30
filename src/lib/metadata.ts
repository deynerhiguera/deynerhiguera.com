import type { Metadata } from "next";

import { localeHref, type Locale } from "@/i18n/config";

import { site } from "./site";

type PageMetadata = { locale: Locale; path: string; title: string; description: string };

/** Canonical URL, language alternates and social tags for one page. */
export function pageMetadata({ locale, path, title, description }: PageMetadata): Metadata {
  const canonical = localeHref(locale, path);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: localeHref("en", path),
        es: localeHref("es", path),
        "x-default": localeHref("en", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: canonical,
      locale: locale === "es" ? "es_CO" : "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
