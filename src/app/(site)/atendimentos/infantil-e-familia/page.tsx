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
  title: "Infantil & Família",
  description:
    "Psicoterapia infantil de 3 a 9 anos em Campinas: ambiente lúdico, protagonismo da criança e orientação aos pais a cada 4 sessões.",
};

const situations = [
  { title: "Birras intensas", body: "Ajudamos a criança a nomear o que sente e a família a lidar com a regulação emocional no dia a dia." },
  { title: "Ansiedade", body: "Medos, preocupações e inquietação acolhidos por meio do brincar e da expressão." },
  { title: "Adaptação escolar", body: "Apoio em mudanças de escola, rotina e na relação com colegas e professores." },
  { title: "Mudanças familiares", body: "Acompanhamento de crianças e famílias em momentos como o divórcio, com cuidado e clareza." },
];

const infantilSteps = [
  { title: "Preencha o formulário", body: "Conte sobre a criança e o que a família busca." },
  { title: "Retorno da equipe", body: "Indicamos o profissional mais adequado ao momento da criança." },
  { title: "Primeira sessão", body: "Um encontro lúdico para a criança conhecer o espaço e o terapeuta." },
  { title: "Retorno aos pais", body: "A cada 4 encontros, uma conversa para alinhar o processo e orientar a família." },
];

export default function InfantilPage() {
  return (
    <>
      <PageHero
        eyebrow="Atendimentos"
        title="Infantil e família"
        body="De 3 a 9 anos: arte, ludicidade e protagonismo da criança. Orientação aos pais a cada 4 encontros — com afeto e clareza."
        image="/images/ubari/infantil-caixa-de-areia.jpg"
        alt="Psicóloga sorrindo atrás de uma caixa de areia com miniaturas"
        position="center 35%"
        actions={[
          { href: "/agendar", label: "Agendar sessão" },
          { href: "/psicopedagogia", label: "Conheça a psicopedagogia" },
        ]}
      />

      <OverlapCard
        title="Cuidar da criança é cuidar da família"
        items={[
          { value: "3 a 9", label: "anos de idade atendidos, em ambiente lúdico e seguro" },
          { value: "4", label: "encontros entre cada retorno aos pais ou cuidadores" },
          { value: "1", label: "mesmo profissional do início ao fim do acompanhamento" },
        ]}
      />

      <SplitBand
        eyebrow="O espaço"
        title="Um espaço pensado para a criança"
        body={[
          "A sala infantil da Ubari é lúdica e segura. A criança é protagonista: brinca, cria e se expressa — enquanto o terapeuta acompanha com ética e presença.",
          "Sem culpa materna como ponto de partida, mas com parceria entre família e profissional.",
        ]}
        items={[
          "Ambiente afetuoso, sem clima de clínica massificada",
          "Recursos lúdicos, como a caixa de areia com miniaturas",
          "Retorno aos pais a cada 4 encontros",
        ]}
        image="/images/ubari/psicopedagogia-caixa-de-areia.jpg"
        alt="Caixa de areia com miniaturas usada nas sessões"
        imageSide="left"
        href="/agendar"
        cta="Agendar sessão"
      />

      <FeatureCards
        eyebrow="Situações"
        title="Momentos em que podemos ajudar"
        items={situations}
        columns={4}
        numbered={false}
      />

      <Steps
        tone="paper"
        title="Como começa o acompanhamento"
        steps={infantilSteps}
      />

      <FaqSection items={[faq[4], faq[5], faq[0], faq[1]]} tone="cream" />

      <CtaBand
        title="Um começo leve para toda a família"
        body="Converse com a nossa equipe e conheça como acolhemos crianças e famílias na Ubari."
        image="/images/ubari/home-equipe.jpg"
        alt="Equipe da Ubari reunida na recepção"
        position="center 40%"
      />
    </>
  );
}
