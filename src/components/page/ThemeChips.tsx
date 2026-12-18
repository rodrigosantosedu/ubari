import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";
import { SectionIntro } from "@/components/page/SectionIntro";

type Group = { title?: string; items: readonly string[] };

type ThemeChipsProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  groups: readonly Group[];
  tone?: "paper" | "cream";
};

export function ThemeChips({
  eyebrow = "Temas",
  title = "Temas que acolhemos",
  description,
  groups,
  tone = "cream",
}: ThemeChipsProps) {
  return (
    <section className={cn("py-12 md:py-20", tone === "cream" ? "bg-cream" : "bg-paper")}>
      <div className="container-ubari">
        <SectionIntro
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="mb-10 md:mb-12"
        />
        <div className="mx-auto flex max-w-[980px] flex-col gap-10">
          {groups.map((group, index) => (
            <FadeIn key={group.title ?? `g-${index}`} delay={index * 0.05}>
              {group.title ? (
                <p className="eyebrow mb-4 text-center">{group.title}</p>
              ) : null}
              <ul className="flex flex-wrap justify-center gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className={cn("chip normal-case tracking-normal", tone === "cream" ? "bg-white" : "bg-cream border-transparent")}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
