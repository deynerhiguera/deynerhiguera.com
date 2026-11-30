import { Intro } from "@/components/sections/Intro";
import { SectionShell } from "@/components/sections/SectionShell";
import { getI18n } from "@/i18n/server";
import { sectionIds } from "@/lib/site";

export default async function HomePage() {
  const { dictionary } = await getI18n();

  return (
    <>
      <Intro dictionary={dictionary} />
      {sectionIds.map((id, position) => (
        <SectionShell key={id} id={id} index={position + 1} title={dictionary.sections[id]}>
          <p className="text-lg text-muted">{dictionary.sections.pending}</p>
        </SectionShell>
      ))}
    </>
  );
}
