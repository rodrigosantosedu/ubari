import type { Metadata } from "next";
import { faq } from "@/content/faq";
import { PageHero } from "@/components/page/PageHero";
import { OverlapCard } from "@/components/page/OverlapCard";
import { FeatureCards } from "@/components/page/FeatureCards";
import { Steps } from "@/components/page/Steps";
import { CtaBand } from "@/components/page/CtaBand";
import { SplitBand } from "@/components/home/SplitBand";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  title: "Terapia para Adultos",
  description:
    "Terapia particular para adultos em Campinas e online: ansiedade, burnout, depressão, conflitos relacionais, autoestima e reconstrução de vida.",
};

const themes = [
  { title: "Ansiedade", body: "A ansiedade não precisa controlar a forma como você vive, trabalha ou se relaciona." },
  { title: "Burnout e esgotamento", body: "Quando a cobrança constante esgota corpo e mente, há espaço para reorganizar o ritmo." },
  { title: "Sobrecarga e dupla jornada", body: "Cuidar de tudo e de todos — e esquecer de si. A Ubari é um espaço para desacelerar." },
  { title: "Depressão e humor baixo", body: "Acompanhamento ético e contínuo, sem promessas milagrosas — com presença e vínculo." },
  { title: "Conflitos relacionais e familiares", body: "Escuta sem julgamento para reorganizar vínculos e limites." },
  { title: "Vícios e compulsões", body: "Um processo individualizado, com o mesmo profissional do início ao fim." },
  { title: "Autoestima", body: "Resgatar a própria voz e a autonomia, no seu tempo." },
  { title: "Reconstrução de vida", body: "Pós-divórcio, fim de relação tóxica ou mudança profunda — um lugar para recomeçar com cuidado." },
];

export default function AdultosPage() {
  return (
    <>
      <PageHero
        eyebrow="Atendimentos"
        title="Terapia para adultos"
        body="Sessões semanais com escuta ética e sem julgamentos. Pontualidade, privacidade e um espaço para desacelerar e reorganizar a mente."
        image="/images/ubari/home-historia-recepcao.jpg"
        alt="Sala de estar acolhedora da Ubari com sofá e quadros"
        position="center 60%"
        actions={[
          { href: "/agendar", label: "Agendar sessão" },
          { href: "/psicologia", label: "Conheça a psicologia" },
        ]}
      />

      <OverlapCard
        title="Um espaço para desacelerar"
        lead="Escuta ética e contínua, no seu ritmo, com o mesmo profissional de referência."
        items={[
          { value: "Semanal", label: "frequência habitual das sessões, ajustada ao seu momento" },
          { value: "1", label: "profissional de referência do início ao fim do processo" },
          { value: "2", label: "modalidades: presencial no Taquaral e online" },
        ]}
      />

      <SplitBand
        eyebrow="Como trabalhamos"
        title="Sem pressa, sem julgamentos"
        body={[
          "Lidamos com a dor sem dramatizar — e sem prometer cura. O foco é o processo e o vínculo terapêutico, construídos com ética, pontualidade e privacidade.",
          "Você não precisa esperar chegar ao limite para buscar ajuda.",
        ]}
        items={["Escuta ética e sigilosa", "Mesmo profissional do início ao fim", "Presencial ou online"]}
        image="/images/ubari/psicologia-consultorio.jpg"
        alt="Consultório de atendimento adulto na Ubari"
        href="/agendar"
        cta="Agendar sessão"
      />

      <FeatureCards
        id="temas"
        eyebrow="Temas"
        title="Temas que acolhemos"
        description="Cada história é única. Estes são alguns dos momentos em que nossos pacientes nos procuram."
        items={themes}
        columns={4}
        numbered={false}
      />

      <Steps tone="paper" />

      <FaqSection items={[faq[0], faq[1], faq[2], faq[3]]} tone="cream" />

      <CtaBand
        title="Você não precisa passar por isso sozinho"
        body="Agende sua sessão e comece no seu tempo, com acolhimento desde o primeiro contato."
        image="/images/ubari/psicologia-hero.jpg"
        alt="Recepção da Ubari com mural"
        position="center 55%"
      />
    </>
  );
}
