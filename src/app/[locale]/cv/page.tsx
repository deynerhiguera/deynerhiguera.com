import type { Metadata } from "next";

import { CvSheet } from "@/components/cv/CvSheet";
import { getI18n } from "@/i18n/server";
import { site } from "@/lib/site";

/**
 * Source for the downloadable PDF (`npm run cv:pdf`). Not linked anywhere and kept
 * out of search results: visitors download the PDF instead.
 */
export async function generateMetadata(): Promise<Metadata> {
  const { dictionary } = await getI18n();

  return { title: `${dictionary.cv.title} | ${site.name}`, robots: { index: false, follow: false } };
}

export default async function CvPage() {
  const { locale, dictionary } = await getI18n();

  return <CvSheet locale={locale} dictionary={dictionary} />;
}
