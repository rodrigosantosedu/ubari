import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";
import { SectionIntro } from "@/components/page/SectionIntro";

type Step = { title: string; body: string };

export const defaultSteps: readonly Step[] = [
  {
    title: "Preencha o formulário",
    body: "Algumas perguntas rápidas para entendermos o que você busca.",
  },
  {
    title: "Retorno da equipe",
    body: "Nossa equipe entra em contato e indica o profissional mais adequado para você.",
  },
  {
    title: "Primeira sessão",
    body: "Um encontro para nos conhecermos, sem pressão e sem pressa — no seu ritmo.",
  },
  {
    title: "Acompanhamento contínuo",
    body: "O mesmo profissional de referência do início ao fim do processo.",
  },
];

type StepsProps = {
  title?: string;
  description?: string;
  steps?: readonly Step[];
  tone?: "paper" | "cream";
};

export function Steps({
  title = "Como começa o seu cuidado",
  description,
  steps = defaultSteps,
  tone = "paper",
}: StepsProps) {
  return (
    <section className={cn("py-12 md:py-20", tone === "cream" ? "bg-cream" : "bg-paper")}>
      <div className="container-ubari">
        <SectionIntro
          eyebrow="Passo a passo"
          title={title}
          description={description}
          className="mb-10 md:mb-14"
        />
        <div className="grid border-b border-ink/15 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <FadeIn
              key={step.title}
              delay={index * 0.06}
              className="border-t border-ink/15 py-8 md:py-10 md:pr-8 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-ink/15 lg:[&:not(:first-child)]:pl-8"
            >
              <div>
                <p className="font-serif text-[40px] leading-none tracking-[-0.02em] text-gold-deep">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-h3 mt-5 text-ink">{step.title}</h3>
                <p className="text-small mt-3 text-ink-soft">{step.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
