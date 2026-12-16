import { FadeIn } from "@/components/ui/FadeIn";
import type { SpecialtyServiceCard } from "@/content/specialties";

type SpecialtyServiceCardsProps = {
  title?: string;
  items: readonly SpecialtyServiceCard[];
};

/** detalhe_6 — cards de serviço/objetivo com descrição e bullets opcionais */
export function SpecialtyServiceCards({
  title,
  items,
}: SpecialtyServiceCardsProps) {
  return (
    <section className="bg-white py-16 min-[480px]:py-[66px]">
      <div className="mx-[5%] min-[1920px]:mx-[10%]">
        {title ? (
          <FadeIn className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-serif text-[36px] font-normal leading-[1.25] tracking-[-0.02em] text-black min-[480px]:text-[39px] min-[480px]:leading-[49px]">
              {title}
            </h2>
          </FadeIn>
        ) : null}

        <div className="mx-auto grid max-w-5xl gap-6 min-[768px]:grid-cols-2">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.06}>
              <article className="flex h-full flex-col border border-black/10 bg-ubari-cream px-6 py-8 min-[480px]:px-8 min-[480px]:py-10">
                <h3 className="font-serif text-2xl leading-[1.25] text-black min-[480px]:text-[28px]">
                  {item.title}
                </h3>
                <p className="mt-4 font-sans text-sm font-light leading-[1.75] text-[#636768] min-[480px]:text-base">
                  {item.body}
                </p>
                {item.bullets && item.bullets.length > 0 ? (
                  <ul className="mt-6 space-y-3">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="font-sans text-sm leading-[1.6] text-black before:mr-3 before:text-ubari-bronze before:content-['—']"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
