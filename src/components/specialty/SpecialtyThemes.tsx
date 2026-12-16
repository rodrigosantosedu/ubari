import { FadeIn } from "@/components/ui/FadeIn";
import type { SpecialtyThemeGroup } from "@/content/specialties";

type SpecialtyThemesProps = {
  title?: string;
  groups: readonly SpecialtyThemeGroup[];
};

/** detalhe_5 — grade de temas (um retângulo por item) */
export function SpecialtyThemes({ title, groups }: SpecialtyThemesProps) {
  return (
    <section className="bg-ubari-cream py-16 min-[480px]:py-[66px]">
      <div className="mx-[5%] min-[1920px]:mx-[10%]">
        {title ? (
          <FadeIn className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-serif text-[36px] font-normal leading-[1.25] tracking-[-0.02em] text-black min-[480px]:text-[39px] min-[480px]:leading-[49px]">
              {title}
            </h2>
          </FadeIn>
        ) : null}

        <div className="mx-auto flex max-w-5xl flex-col gap-12">
          {groups.map((group, groupIndex) => (
            <FadeIn key={group.title ?? `group-${groupIndex}`} delay={groupIndex * 0.05}>
              {group.title ? (
                <p className="mb-5 text-center font-sans text-[10px] font-medium uppercase tracking-[3px] text-black">
                  {group.title}
                </p>
              ) : null}
              <ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 min-[992px]:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="btn-outline-dark flex min-h-[56px] w-full items-center justify-center px-4 py-4 text-center text-[11px] leading-snug tracking-[1px]">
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
