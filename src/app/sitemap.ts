import type { MetadataRoute } from "next";

import { projects } from "@/content/projects";
import { localeHref, locales } from "@/i18n/config";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/cv", ...projects.map((project) => `/work/${project.slug}`)];
  const absolute = (path: string) => new URL(path, site.url).toString();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(localeHref(locale, path)),
      alternates: {
        languages: {
          en: absolute(localeHref("en", path)),
          es: absolute(localeHref("es", path)),
        },
      },
    })),
  );
}
