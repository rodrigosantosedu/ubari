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
  title: "Terapia Online — Brasil e Exterior",
  description:
    "Terapia online em português para o Brasil e brasileiros nos EUA, Canadá e Europa. Horários por fuso e pagamento em reais.",
};

const benefits = [
  { title: "Em português", body: "Sem traduzir a dor. Conversas com quem compartilha referências culturais brasileiras." },
  { title: "No seu fuso", body: "Horários pensados para quem está nos EUA, Canadá, Europa e outras regiões." },
  { title: "Pagamento simples", body: "Agendamento direto e a praticidade de pagar em reais — sem burocracia." },
];

const onlineSteps = [
  { title: "Preencha o formulário", body: "Informe onde você mora e em que horários costuma estar disponível." },
  { title: "Retorno da equipe", body: "Indicamos o profissional mais adequado e alinhamos horários no seu fuso." },
  { title: "Primeira sessão", body: "Um encontro por vídeo para nos conhecermos, sem pressão e sem pressa." },
  { title: "Acompanhamento contínuo", body: "O mesmo profissional de referência, estando você onde estiver." },
];

export default function OnlinePage() {
  return (
    <>
      <PageHero
        eyebrow="Atendimentos"
        title="Online no Brasil e no exterior"
        body="Terapia em português com quem entende sua cultura. Horários compatíveis com o seu fuso e pagamento simples em reais."
        image="/images/ubari/online-atendimento.jpg"
        alt="Atendimento online com notebook e miniaturas sobre a mesa"
        position="center 55%"
        actions={[{ href: "/agendar", label: "Agendar sessão" }]}
      />

      <OverlapCard
        title="Longe de casa, perto de quem entende você"
        lead="Isolamento, adaptação cultural, saudade e estresse do dia a dia lá fora — acolhidos em português, com continuidade."
        items={[
          { value: "Português", label: "sessões com referências culturais brasileiras" },
          { value: "Seu fuso", label: "EUA, Canadá, Europa e outras regiões" },
          { value: "Em reais", label: "agendamento direto e pagamento simplificado" },
        ]}
      />

      <SplitBand
        eyebrow="Para quem vive fora"
        title="O mesmo cuidado da Ubari, onde você estiver"
        body={[
          "Atendemos brasileiros no Brasil e no exterior com a mesma escuta ética, o mesmo vínculo contínuo e o mesmo profissional de referência do início ao fim.",
          "A distância não precisa ser sinônimo de solidão: a terapia é um espaço de continuidade em meio às mudanças.",
        ]}
        items={["Atendimento por vídeo, em português", "Horários por fuso", "Vínculo contínuo, sem rotatividade"]}
        image="/images/ubari/hero-recepcao.jpg"
        alt="Recepção da Ubari, em Campinas"
        href="/agendar"
        cta="Agendar sessão"
      />

      <FeatureCards
        eyebrow="Vantagens"
        title="Por que fazer terapia online na Ubari"
        items={benefits}
        columns={3}
      />

      <Steps tone="paper" title="Como funciona" steps={onlineSteps} />

      <FaqSection items={[faq[3], faq[0], faq[1], faq[2]]} tone="cream" />

      <CtaBand
        title="Onde você estiver, a Ubari está com você"
        body="Conte seu fuso e sua rotina. Nossa equipe organiza o melhor horário para começar."
        image="/images/ubari/hero-fachada.jpg"
        alt="Fachada do casarão da Ubari no Taquaral"
        position="center 60%"
      />
    </>
  );
}
