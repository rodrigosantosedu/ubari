import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionIntro } from "@/components/page/SectionIntro";
import type { SpecialtyApproach } from "@/content/specialties";

type SpecialtyApproachesProps = {
  title: string;
  items: readonly SpecialtyApproach[];
};

export function SpecialtyApproaches({ title, items }: SpecialtyApproachesProps) {
  return (
    <section className="bg-cream py-12 md:py-20">
      <div className="container-ubari">
        <SectionIntro eyebrow="Abordagens" title={title} className="mb-10 md:mb-14" />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[4px] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.2)]">
                <div className="relative h-[300px] overflow-hidden bg-cream md:h-[340px]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="img-zoom object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-h3 text-ink">{item.title}</h3>
                  {item.subtitle ? (
                    <p className="eyebrow mt-3 !normal-case !tracking-[0.04em] text-ink-soft">
                      {item.subtitle}
                    </p>
                  ) : null}
                  <p className="text-small mt-3 text-ink-soft first-letter:uppercase">{item.body}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
