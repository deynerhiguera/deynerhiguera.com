import { About } from "@/components/sections/About";
import { Career } from "@/components/sections/Career";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { Services } from "@/components/sections/Services";
import { Stack } from "@/components/sections/Stack";
import { Works } from "@/components/sections/Works";
import { StructuredData } from "@/components/StructuredData";
import { profile } from "@/content/profile";
import { getI18n } from "@/i18n/server";

export default async function HomePage() {
  const { locale, dictionary } = await getI18n();
  const { home, sections } = dictionary;

  return (
    <>
      <StructuredData jobTitle={dictionary.intro.role} />
      <Hero locale={locale} dictionary={dictionary} />
      <Services locale={locale} labels={home.services} title={sections.services} />
      <MarqueeBand word={profile.title[locale].split(" · ")[0] ?? ""} />
      <Career locale={locale} label={home.career} />
      <Works locale={locale} labels={dictionary.works} home={home.works} />
      <About
        locale={locale}
        labels={dictionary.about}
        sectionLabel={home.about.label}
        title={sections.about}
        portraitCaption={dictionary.intro.portraitPending}
      />
      <Stack locale={locale} label={home.stack} />
      <Contact locale={locale} labels={dictionary.contact} home={home.contact} />
    </>
  );
}
