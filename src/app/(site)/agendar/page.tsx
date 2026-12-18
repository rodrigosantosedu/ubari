import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/page/PageHero";
import { defaultSteps } from "@/components/page/Steps";
import { FadeIn } from "@/components/ui/FadeIn";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Agendar sessão",
  description:
    "Preencha o formulário de qualificação da Ubari. Nossa equipe indica o profissional mais adequado para você.",
  robots: { index: true, follow: true },
};

export default function AgendarPage() {
  return (
    <>
      <PageHero
        eyebrow="Agendar"
        title="Dê o primeiro passo"
        body="Algumas perguntas rápidas para entendermos o que você busca. Em seguida, nossa equipe indica o profissional mais adequado."
        image="/images/ubari/hero-recepcao.jpg"
        alt="Recepção acolhedora da Ubari"
        position="center 55%"
        size="compact"
      />

      <section className="bg-cream py-12 md:py-20">
        <div className="container-ubari grid gap-10 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Passo a passo</p>
              <h2 className="text-h2 mt-4 text-balance text-ink">
                O que acontece depois
              </h2>
              <ol className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
                {defaultSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-5 py-5">
                    <span className="font-serif text-[28px] leading-none text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-[20px] leading-[1.2] text-ink">
                        {step.title}
                      </h3>
                      <p className="text-small mt-1 text-ink-soft">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="text-small mt-6 text-ink-soft">
                Sem filas e sem rotatividade de terapeutas. Suas informações são
                tratadas com total sigilo —{" "}
                <Link href="/politica-de-privacidade" className="link-bronze">
                  Política de Privacidade
                </Link>
                .
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark mt-6"
              >
                Prefiro o WhatsApp
              </a>
            </div>
          </FadeIn>
          <FadeIn className="lg:col-span-7" delay={0.1}>
            <LeadForm formId="agendar_page" />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
