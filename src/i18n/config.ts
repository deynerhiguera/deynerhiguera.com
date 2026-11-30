export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Public URL of a page in a given language. `path` starts with a slash. */
export function localeHref(locale: Locale, path = "/"): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** The same page without its language prefix. */
export function pathWithoutLocale(pathname: string): string {
  return pathname.replace(/^\/(?:en|es)(?=\/|$)/, "") || "/";
}
