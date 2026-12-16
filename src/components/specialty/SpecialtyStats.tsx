import { FadeIn } from "@/components/ui/FadeIn";
import type { SpecialtyStat } from "@/content/specialties";

type SpecialtyStatsProps = {
  title: string;
  stats: readonly SpecialtyStat[];
};

/** detalhe_2 — indicadores em três colunas */
export function SpecialtyStats({ title, stats }: SpecialtyStatsProps) {
  return (
    <section className="bg-white py-16 min-[480px]:py-[66px]">
      <div className="mx-[5%] min-[1920px]:mx-[10%]">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-[28px] font-normal leading-[1.35] tracking-[-0.02em] text-black min-[480px]:text-[36px] min-[480px]:leading-[1.3] min-[992px]:text-[39px] min-[992px]:leading-[49px]">
            {title}
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-10 min-[768px]:grid-cols-3 min-[768px]:gap-0">
          {stats.map((stat, index) => (
            <FadeIn
              key={`${stat.value}-${index}`}
              delay={index * 0.08}
              className={
                index === 0
                  ? "min-[768px]:pr-10"
                  : "border-t border-black/10 pt-10 min-[768px]:border-l min-[768px]:border-t-0 min-[768px]:px-10 min-[768px]:pt-0"
              }
            >
              <p className="font-serif text-[48px] font-normal leading-none tracking-[-0.02em] text-black min-[480px]:text-[56px]">
                {stat.value}
              </p>
              <p className="mt-4 max-w-xs font-sans text-sm font-light leading-[1.7] text-[#636768] min-[480px]:text-base">
                {stat.label}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
