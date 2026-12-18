import type { Metadata } from "next";
import { history, pillars } from "@/content/home";
import { site } from "@/content/site";
import { PageHero } from "@/components/page/PageHero";
import { OverlapCard } from "@/components/page/OverlapCard";
import { FeatureCards } from "@/components/page/FeatureCards";
import { CtaBand } from "@/components/page/CtaBand";
import { SplitBand } from "@/components/home/SplitBand";
import { FullBleed } from "@/components/home/FullBleed";
import { Objectives } from "@/components/home/Objectives";

export const metadata: Metadata = {
  title: "A Ubari",
  description:
    "História, filosofia e pilares do cuidado Ubari: acolhedor, individualizado e contínuo. Processo de individuação no Taquaral, Campinas.",
};

export default function AUbariPage() {
  return (
    <>
      <PageHero
        eyebrow="A Ubari"
        title={site.manifesto}
        body="Um espaço de parada e acolhimento no Taquaral, dedicado ao equilíbrio emocional e ao reencontro de si."
        image="/images/ubari/hero-fachada.jpg"
        alt="Fachada do casarão da Ubari no Taquaral, Campinas"
        position="center 60%"
        actions={[
          { href: "/agendar", label: "Agendar sessão" },
          { href: "#equipe", label: "Conheça a equipe" },
        ]}
      />

      <OverlapCard
        title="Uma história de escuta qualificada"
        items={[
          { value: "2012", label: "ano de fundação do consultório, em Campinas" },
          { value: "4", label: "especialidades integradas em um só espaço" },
          { value: "2", label: "modalidades de atendimento: presencial e online" },
        ]}
      />

      <SplitBand
        eyebrow="Nossa história"
        title={history.title}
        body={history.body}
        image="/images/ubari/a-ubari-fundadora.jpg"
        alt="Fundadora da Ubari na recepção do casarão"
        position="center 20%"
        imageSide="left"
        stretch
      />

      <FeatureCards
        eyebrow="Filosofia"
        title="Os três pilares do nosso cuidado"
        description="Individuação: uma jornada de autoconhecimento que respeita a sua história e a sua autonomia."
        items={pillars.map((p) => ({ title: p.title, body: p.description }))}
        columns={3}
      />

      <span id="equipe" className="block scroll-mt-24" aria-hidden />
      <FullBleed
        eyebrow="Equipe"
        title="Nossa equipe"
        body="Psicólogos, nutricionista e psicopedagogo unidos por um único propósito: transformar vidas com segurança, ética e profunda sensibilidade."
        image="/images/ubari/home-equipe.jpg"
        alt="Equipe da Ubari reunida na recepção"
        primaryHref="/agendar"
        primaryLabel="Agendar consulta"
        secondaryHref="/contato"
        secondaryLabel="Fale conosco"
      />

      <Objectives />

      <CtaBand
          title="Venha conhecer a Ubari"
          body="Agende uma consulta e sinta de perto o acolhimento do nosso casarão."
          image="/images/ubari/galeria-sacada-jardim.jpg"
          alt="Sacada e jardim do casarão da Ubari"
          position="center 60%"
      />
    </>
  );
}
