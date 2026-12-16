import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import type { SpecialtyApproach } from "@/content/specialties";

type SpecialtyApproachesProps = {
  title: string;
  items: readonly SpecialtyApproach[];
};

/** detalhe_4 — cards de abordagem com foto */
export function SpecialtyApproaches({ title, items }: SpecialtyApproachesProps) {
  return (
    <section className="bg-white py-16 min-[480px]:py-[66px]">
      <div className="mx-[5%] min-[1920px]:mx-[10%]">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-[28px] font-normal leading-[1.3] tracking-[-0.02em] text-black min-[480px]:text-[36px] min-[480px]:leading-[1.25] min-[992px]:text-[39px] min-[992px]:leading-[49px]">
            {title}
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-10 min-[768px]:grid-cols-3 min-[768px]:gap-8">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.08}>
              <article>
                <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f5f5]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-5 font-serif text-xl text-black min-[480px]:text-2xl">
                  {item.title}
                </h3>
                {item.subtitle ? (
                  <p className="mt-2 font-sans text-sm italic leading-[1.6] text-[#636768]">
                    {item.subtitle}
                  </p>
                ) : null}
                <p className="mt-3 font-sans text-sm font-light leading-[1.7] text-[#636768] min-[480px]:text-base">
                  {item.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
