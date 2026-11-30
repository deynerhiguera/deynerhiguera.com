import type { Locale } from "../i18n/config.ts";

/** Static files written by `npm run cv:pdf`. */
export function cvDownloadHref(locale: Locale) {
  return `/downloads/Deyner-Higuera-CV-${locale.toUpperCase()}.pdf`;
}
