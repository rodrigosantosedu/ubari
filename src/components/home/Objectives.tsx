import { objectives } from "@/content/home";
import { FadeIn } from "@/components/ui/FadeIn";

export function Objectives() {
  return (
    <section className="section-padding border-y border-ubari-line bg-ubari-warm">
      <div className="container-ubari">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-[36px] font-normal leading-[1.25] tracking-[-0.02em] text-ubari-ink min-[480px]:text-[39px] min-[480px]:leading-[49px]">
            {objectives.title}
          </h2>
          <p className="mt-6 font-sans text-sm font-light leading-[1.8] text-ubari-mute md:text-base">
            {objectives.intro}
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-2 md:gap-10">
          {objectives.items.map((item, i) => (
            <FadeIn
              key={item.title}
              delay={i * 0.06}
              className="border border-ubari-line bg-white p-8 md:p-10"
            >
              <p className="font-display text-[11px] tracking-[0.2em] text-ubari-clay">
                0{i + 1}
              </p>
              <h3 className="mt-4 font-serif text-xl text-ubari-ink md:text-[1.35rem] md:leading-snug">
                {item.title}
              </h3>
              <p className="mt-4 font-sans text-sm leading-[1.7] text-ubari-mute md:text-[0.95rem]">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
