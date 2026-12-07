import { SplitText } from "@/components/motion/SplitText";
import { SparkleIcon } from "@/components/ui/Icons";
import { services } from "@/content/services";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

type ServicesProps = {
  locale: Locale;
  labels: Dictionary["home"]["services"];
  title: string;
};

export function Services({ locale, labels, title }: ServicesProps) {
  const [first, second] = labels.title;

  return (
    <section
      id="services"
      aria-label={title}
      className="scroll-mt-0 bg-bg-2 frame"
    >
      <div className="grid gap-10 pt-24 pb-16 md:pt-32 lg:grid-cols-12 lg:pb-32">
        <h2
          data-motion-reveal="letters"
          className="text-[length:var(--heading-1)] leading-tight font-extrabold uppercase lg:col-span-7"
        >
          <SplitText text={first ?? ""} />{" "}
          <span className="text-accent">
            <SplitText text={second ?? ""} />
          </span>{" "}
          /
        </h2>
        <div
          data-motion-reveal="rise"
          className="flex flex-col gap-6 lg:col-span-5 lg:pt-6"
        >
          <p className="text-lg text-muted">( {labels.label.toUpperCase()} )</p>
          <p className="text-[clamp(1.35rem,2.2vw,2rem)] leading-snug font-semibold text-muted">
            {labels.lead}
          </p>
        </div>
      </div>

      <div
        data-motion-stack
        style={
          {
            "--stack-count": services.length,
          } as React.CSSProperties
        }
        className="service-stack pb-24"
      >
        {services.map((service, position) => (
          // Stacking on large screens: see .service-stack in globals.css.
          <div
            key={service.id}
            style={
              {
                "--stack-index": position,
                "--stack-rest": services.length - 1 - position,
              } as React.CSSProperties
            }
            className="service-slot"
          >
            <div
              data-motion-loop
              data-motion-stack-item
              className="service-card group relative border-t border-accent/50 bg-bg-2"
            >
              <div className="grid gap-6 py-8 lg:grid-cols-12 lg:pt-5 lg:pb-10">
                <p className="text-[length:var(--heading-2)] font-bold lg:col-span-4">
                  ( {String(position + 1).padStart(2, "0")} )
                </p>
                <div className="lg:col-span-7">
                  <div className="flex items-center justify-between gap-6">
                    <h3 className="text-[length:var(--heading-2)] leading-tight font-semibold">
                      {service.title[locale]}
                    </h3>
                    <SparkleIcon className="motion-rotate size-10 shrink-0 text-white/40" />
                  </div>
                  <p className="mt-6 max-w-md leading-relaxed text-muted">
                    {service.body[locale]}
                  </p>
                  <ul className="mt-8">
                    {service.points.map((point, index) => (
                      <li
                        key={point.en}
                        className="flex items-baseline gap-3 border-b border-accent/50 py-3 text-[length:var(--heading-4)] font-semibold"
                      >
                        <span className="text-sm font-normal text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {point[locale]}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-accent/60 px-6 text-sm font-semibold hover:bg-accent"
                  >
                    {labels.cta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
