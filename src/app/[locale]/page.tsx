import { About } from "@/components/sections/About";
import { Career } from "@/components/sections/Career";
import { Contact } from "@/components/sections/Contact";
import { Intro } from "@/components/sections/Intro";
import { SectionShell } from "@/components/sections/SectionShell";
import { Skills } from "@/components/sections/Skills";
import { Works } from "@/components/sections/Works";
import { StructuredData } from "@/components/StructuredData";
import { getI18n } from "@/i18n/server";
import { sectionIds, type SectionId } from "@/lib/site";

export default async function HomePage() {
  const { locale, dictionary } = await getI18n();

  const content: Record<SectionId, React.ReactNode> = {
    about: <About locale={locale} labels={dictionary.about} />,
    career: <Career locale={locale} labels={dictionary.career} />,
    skills: <Skills locale={locale} />,
    work: <Works locale={locale} labels={dictionary.works} />,
    contact: <Contact labels={dictionary.contact} />,
  };

  return (
    <>
      <StructuredData jobTitle={dictionary.intro.role} />
      <Intro locale={locale} dictionary={dictionary} />
      {sectionIds.map((id, position) => (
        <SectionShell key={id} id={id} index={position + 1} title={dictionary.sections[id]}>
          {content[id]}
        </SectionShell>
      ))}
    </>
  );
}
