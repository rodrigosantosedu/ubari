import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";
import { SectionIntro } from "@/components/page/SectionIntro";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "O Espaço",
  description:
    "Conheça o casarão da Ubari no Taquaral, Campinas: fachada, recepção, sacada, jardim e detalhes acolhedores.",
};

type Shot = {
  title: string;
  image: string;
  alt: string;
  span: string;
  height: string;
  position?: string;
};

const shots: readonly Shot[] = [
  { title: "Sacada e jardim", image: "/images/ubari/galeria-sacada-jardim.jpg", alt: "Sacada e jardim do casarão da Ubari", span: "md:col-span-8", height: "h-[320px] md:h-[460px]", position: "center 60%" },
  { title: "Casarão", image: "/images/ubari/galeria-casarao-placa.jpg", alt: "Placa da Ubari na fachada do casarão", span: "md:col-span-4", height: "h-[380px] md:h-[460px]", position: "center 35%" },
  { title: "Ambiente interno", image: "/images/ubari/galeria-ambiente-interno.jpg", alt: "Recepção com mural e lustre", span: "md:col-span-4", height: "h-[380px] md:h-[460px]" },
  { title: "Recepção", image: "/images/ubari/galeria-recepcao.jpg", alt: "Detalhes artesanais na recepção da Ubari", span: "md:col-span-8", height: "h-[320px] md:h-[460px]" },
  { title: "Fachada", image: "/images/ubari/galeria-fachada.jpg", alt: "Fachada do casarão da Ubari no Taquaral", span: "md:col-span-5", height: "h-[380px] md:h-[460px]", position: "center 40%" },
  { title: "Área externa", image: "/images/ubari/galeria-area-externa.jpg", alt: "Vista da sacada e do estacionamento", span: "md:col-span-7", height: "h-[320px] md:h-[460px]" },
];

export default function EspacoPage() {
  return (
    <>
      <PageHero
        eyebrow="O espaço"
        title="Um refúgio urbano no Taquaral"
        body="Saúde, bem-estar e qualidade de vida em um casarão pensado para conforto, privacidade e a sensação de casa."
        image="/images/ubari/home-saude-fachada.jpg"
        alt="Sacada do casarão da Ubari com o logotipo na fachada"
        position="center 45%"
        size="compact"
        actions={[{ href: "/agendar", label: "Agendar sessão" }]}
      />

      <section className="bg-paper py-12 md:py-20">
        <div className="container-ubari">
          <SectionIntro
            eyebrow="Ambientes"
            title="Cada canto pensado para acolher"
            description="Do jardim à recepção, o casarão foi preparado para que a sua chegada seja tranquila."
            className="mb-10 md:mb-14"
          />
          <div className="grid gap-6 md:grid-cols-12">
            {shots.map((shot, i) => (
              <FadeIn key={shot.title} delay={(i % 2) * 0.06} className={shot.span}>
                <figure>
                  <div className={`relative overflow-hidden rounded-[4px] ${shot.height}`}>
                    <Image
                      src={shot.image}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 66vw"
                      className="img-zoom object-cover"
                      style={{ objectPosition: shot.position ?? "center" }}
                    />
                  </div>
                  <figcaption className="eyebrow mt-4">{shot.title}</figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Venha nos visitar"
        body="Agende uma consulta e conheça de perto o nosso espaço."
        image="/images/ubari/home-banner-sacada.jpg"
        alt="Recepção da Ubari"
      />
    </>
  );
}
