import { Chips } from "@/components/ui/Chips";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";

export function Skills({ locale }: { locale: Locale }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.id} data-build="box" className="border-t-2 border-fg pt-4">
          <h3 className="mb-4 text-2xl display">{group.title[locale]}</h3>
          <Chips items={group.items.map((item) => (typeof item === "string" ? item : item[locale]))} />
        </div>
      ))}
    </div>
  );
}
