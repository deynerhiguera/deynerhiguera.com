export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Public URL of the home page in a given language. */
export function localeHref(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}
