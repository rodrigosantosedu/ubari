import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/page/PageHero";
import { SplitBand } from "@/components/home/SplitBand";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionIntro } from "@/components/page/SectionIntro";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Ubari Espaço de Psicologia: formulário de agendamento, WhatsApp, telefone, e-mail e endereço no Taquaral, Campinas.",
};

const channels = [
  {
    label: "WhatsApp",
    value: "Conversar agora",
    href: getWhatsAppUrl(),
    cta: "Abrir conversa",
    external: true,
  },
  {
    label: "Telefone",
    value: site.contact.phone,
    href: site.contact.phoneHref,
    cta: "Ligar",
    external: false,
  },
  {
    label: "E-mail",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    cta: "Enviar e-mail",
    external: false,
  },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Estamos aqui para te acolher"
        body="Escolha o canal que for mais confortável. Respondemos com cuidado e sigilo."
        image="/images/ubari/home-banner-sacada.jpg"
        alt="Recepção acolhedora da Ubari"
        size="compact"
        actions={[{ href: "/agendar", label: "Agendar sessão" }]}
      />

      <section className="relative z-10 pb-12 md:pb-20">
        <div className="container-ubari">
          <div className="-mt-20 grid gap-5 md:grid-cols-3 md:gap-6">
            {channels.map((c, i) => (
              <FadeIn key={c.label} delay={i * 0.06} className="h-full">
                <article className="flex h-full flex-col items-center rounded-[4px] bg-white px-6 py-8 text-center shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                  <p className="eyebrow">{c.label}</p>
                  <p className="font-serif mt-4 break-words text-[24px] leading-[1.2] text-ink">
                    {c.value}
                  </p>
                  <a
                    href={c.href}
                    {...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="btn-outline-dark mt-6"
                  >
                    {c.cta}
                  </a>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <SplitBand
        eyebrow="Visite a Ubari"
        title="Um casarão no Taquaral, perto da Lagoa"
        body={[
          `${site.address.full}`,
          `${site.hours.weekdays}. ${site.hours.saturday}.`,
          "Estacionamento fácil para que a chegada seja tranquila.",
        ]}
        image="/images/ubari/galeria-area-externa.jpg"
        alt="Fachada do casarão da Ubari com a sacada"
        imageSide="left"
        tone="cream"
        href={site.address.mapsUrl}
        cta="Ver no mapa"
      />

      <section id="trabalhe-conosco" className="bg-paper py-12 md:py-20">
        <div className="container-ubari">
          <SectionIntro
            eyebrow="Carreira"
            title="Trabalhe conosco"
            description="Psicólogos(as) com CRP ativo e alinhamento com o cuidado acolhedor, individualizado e contínuo podem enviar currículo para o e-mail abaixo, com o assunto “Trabalhe conosco”."
          />
          <FadeIn className="mt-8 text-center">
            <a
              href={`mailto:${site.contact.email}?subject=Trabalhe%20conosco`}
              className="btn-pill"
            >
              Enviar currículo
            </a>
            <p className="text-small mt-6 text-ink-soft">
              Suas informações são tratadas com sigilo.{" "}
              <Link href="/politica-de-privacidade" className="link-bronze">
                Política de Privacidade
              </Link>
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
