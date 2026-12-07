import Image from "next/image";

import { skillGroups } from "@/content/skills";
import { stackLogos } from "@/content/stackLogos";
import type { Locale } from "@/i18n/config";

import { SectionLabel } from "./SectionLabel";

/** Logo for a skill. Every skill in src/content/skills.ts has one. */
function Logo({ skill }: { skill: string }) {
  return (
    <Image
      src={`/logos/${stackLogos[skill]}.svg`}
      alt=""
      width={40}
      height={40}
      unoptimized
      className="h-auto w-6 shrink-0 object-contain sm:w-7 lg:w-10"
    />
  );
}

export function Stack({ locale, label }: { locale: Locale; label: readonly string[] }) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="w-full bg-bg-2 px-[3%] py-14 md:py-16 lg:py-[120px]"
    >
      <div className="mb-6 md:mb-10 lg:mb-[10%]">
        <SectionLabel id="skills-title" parts={label} size="large" />
      </div>

      <div className="mt-4 flex flex-col space-y-8 px-1 sm:px-3 md:space-y-12 lg:mt-12 lg:space-y-20 lg:px-6">
        {skillGroups.map((group) => (
          <div key={group.id} className="grid grid-cols-12 gap-y-3 md:gap-x-6 md:gap-y-4 lg:gap-y-6">
            <h3
              data-motion-reveal="start"
              className="col-span-12 text-lg font-bold text-muted uppercase md:col-span-4 md:text-xl lg:text-[length:var(--heading-4)]"
            >
              {group.title[locale]}
            </h3>
            <ul className="col-span-12 flex flex-wrap gap-x-5 gap-y-3.5 sm:gap-x-7 sm:gap-y-5 md:col-span-8 lg:gap-x-11 lg:gap-y-9">
              {group.items.map((item, position) => {
                const name = typeof item === "string" ? item : item[locale];
                const skill = typeof item === "string" ? item : item.en;
                return (
                  <li
                    key={name}
                    data-motion-reveal="rise"
                    style={{ "--motion-delay": `${position * 52}ms` } as React.CSSProperties}
                    className="flex items-center gap-2 leading-none sm:gap-2.5 lg:gap-3.5"
                  >
                    <Logo skill={skill} />
                    <span className="text-sm font-semibold text-[#d4d5d6] sm:text-base lg:text-2xl">{name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
