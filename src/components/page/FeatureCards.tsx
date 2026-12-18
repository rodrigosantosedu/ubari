import { FadeIn } from "@/components/ui/FadeIn";
import { SectionIntro } from "@/components/page/SectionIntro";
import { cn } from "@/lib/cn";

type Feature = {
  title: string;
  body: string;
  bullets?: readonly string[];
};

type FeatureCardsProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  items: readonly Feature[];
  numbered?: boolean;
  columns?: 2 | 3 | 4;
  tone?: "paper" | "cream";
};

const cols = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
} as const;

/** Cartões no padrão do carrossel da home: branco, raio 4px, sombra suave. */
export function FeatureCards({
  id,
  eyebrow,
  title,
  description,
  items,
  numbered = true,
  columns = 2,
  tone = "cream",
}: FeatureCardsProps) {
  return (
    <section
      id={id}
      className={cn("py-12 md:py-20", tone === "cream" ? "bg-cream" : "bg-paper")}
    >
      <div className="container-ubari">
        {title ? (
          <SectionIntro
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="mb-10 md:mb-14"
          />
        ) : null}
        <div className={cn("grid gap-5 md:gap-6", cols[columns])}>
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={(index % 4) * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-[4px] bg-white p-6 shadow-[0_2px_5px_rgba(0,0,0,0.12)] md:p-8">
                {numbered ? (
                  <p className="font-serif text-[32px] leading-none tracking-[-0.02em] text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                ) : (
                  <span className="block h-px w-10 bg-gold" aria-hidden />
                )}
                <h3 className="text-h3 mt-5 text-ink">{item.title}</h3>
                <p className="text-small mt-3 text-ink-soft">{item.body}</p>
                {item.bullets && item.bullets.length > 0 ? (
                  <ul className="mt-5 space-y-3 border-t border-line pt-5">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="text-small flex gap-3 text-ink">
                        <span
                          className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gold-deep"
                          aria-hidden
                        />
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
