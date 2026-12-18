import { objectives } from "@/content/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";

export function Objectives() {
  return (
    <section className="section-padding bg-paper">
      <div className="container-ubari">
        <FadeIn className="max-w-[60ch]">
          <p className="eyebrow">Propósito</p>
          <h2 className="text-h2 mt-4 text-ink">{objectives.title}</h2>
          <p className="text-body mt-6 text-ink">{objectives.intro}</p>
        </FadeIn>

        <div className="mt-14 border-b border-line md:mt-16 md:grid md:grid-cols-2">
          {objectives.items.map((item, i) => (
            <FadeIn
              key={item.title}
              delay={i * 0.06}
              className={cn(
                "border-t border-line py-10 md:px-2 md:py-14",
                i % 2 === 0 ? "md:pr-12" : "md:border-l md:pl-12"
              )}
            >
              <p className="font-serif text-[32px] leading-none tracking-[-0.02em] text-gold-deep md:text-[36px]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-h3 mt-4 text-ink">{item.title}</h3>
              <p className="text-small mt-3 max-w-[46ch] text-ink-soft">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
