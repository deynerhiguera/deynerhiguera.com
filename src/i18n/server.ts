import { notFound } from "next/navigation";
import { locale as localeParam } from "next/root-params";

import { isLocale, type Locale } from "./config";
import { en, type Dictionary } from "./dictionaries/en";
import { es } from "./dictionaries/es";

const dictionaries: Record<Locale, Dictionary> = { en, es };

/** Server Components only: resolves the language of the current route. */
export async function getI18n(): Promise<{ locale: Locale; dictionary: Dictionary }> {
  const locale = await localeParam();
  if (!locale || !isLocale(locale)) notFound();
  return { locale, dictionary: dictionaries[locale] };
}
