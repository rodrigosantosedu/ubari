import { FadeIn } from "@/components/ui/FadeIn";

const stats = [
  { value: "+14", label: "anos de cuidado em saúde mental, emocional e cognitiva no Taquaral." },
  { value: "4", label: "especialidades integradas: Psicologia, Nutrição, Psicopedagogia e Neuropsicologia." },
  { value: "2", label: "modalidades de atendimento: presencial em Campinas e online." },
] as const;

export function Stats() {
  return (
    <section className="relative z-10 pb-12 md:pb-24">
      <div className="container-ubari">
      <FadeIn className="mx-auto -mt-20 max-w-[1100px] rounded-[4px] bg-white px-5 py-7 text-center shadow-[0_8px_24px_rgba(0,0,0,0.12)] md:px-8">
        <h2 className="text-h2 mx-auto mt-5 text-balance">
          Um espaço de escuta qualificada em Campinas
        </h2>
        <div className="mt-6 grid gap-10 pb-4 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {stats.map((s) => (
            <div key={s.value} className="md:px-8">
              <p className="font-serif text-[48px] leading-[1.16] tracking-[-0.01em] md:text-[61px] md:leading-[71px]">
                {s.value}
              </p>
              <p className="mx-auto mt-2 max-w-[22ch] text-[15px] leading-[22.5px] text-ink-soft">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>
      </div>
    </section>
  );
}
