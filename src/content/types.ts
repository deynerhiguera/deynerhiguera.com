import type { Locale } from "../i18n/config.ts";

/** A string in every supported language. The type keeps the two in step. */
export type Text = Record<Locale, string>;
