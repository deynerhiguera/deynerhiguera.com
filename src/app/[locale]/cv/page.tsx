import type { Metadata } from "next";

import { CvSheet } from "@/components/cv/CvSheet";
import { PrintButton } from "@/components/cv/PrintButton";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { cvDownloadHref } from "@/content/cv";
import { localeHref } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dictionary } = await getI18n();

  return pageMetadata({
    locale,
    path: "/cv",
    title: `${dictionary.cv.title} | ${site.name}`,
    description: dictionary.meta.description,
  });
}

const button =
  "flex min-h-11 cursor-pointer items-center border-2 border-fg px-4 text-sm font-bold uppercase hover:bg-fg hover:text-bg";

export default async function CvPage() {
  const { locale, dictionary } = await getI18n();
  const { cv, contact } = dictionary;

  return (
    <div className="py-8 print:p-0">
      <div className="mx-auto mb-6 flex w-[210mm] max-w-full flex-wrap items-center gap-3 px-5 print:hidden">
        <a href={localeHref(locale)} className={button}>
          ← {cv.back}
        </a>
        <a href={cvDownloadHref(locale)} download className={button}>
          {cv.download}
        </a>
        <PrintButton label={cv.print} className={button} />
        <CopyEmailButton
          className={button}
          labels={{
            copyEmail: contact.copyEmail,
            copied: contact.copied,
            copyFailed: contact.copyFailed,
          }}
        />
      </div>
      <div className="border-fg sm:mx-auto sm:w-fit sm:border-2 print:border-0">
        <CvSheet locale={locale} dictionary={dictionary} />
      </div>
    </div>
  );
}
