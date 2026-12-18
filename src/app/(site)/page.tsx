import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Statement } from "@/components/home/Statement";
import { SplitBand } from "@/components/home/SplitBand";
import { FullBleed } from "@/components/home/FullBleed";
import { Objectives } from "@/components/home/Objectives";
import { Differentials } from "@/components/home/Differentials";
import { history, team } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Statement />
      <Differentials />
      <FullBleed
        eyebrow="Ubari · Taquaral, Campinas"
        title="Um refúgio de escuta qualificada"
        body="Cuidado integral, ético e humanizado para a saúde mental, emocional e cognitiva."
        image="/images/ubari/home-banner-sacada.jpg"
        alt="Sacada e área externa da Ubari"
        primaryHref="/a-ubari"
        primaryLabel="Conheça a Ubari"
        secondaryHref="/#contato"
        secondaryLabel="Fale conosco"
      />
      <SplitBand
        title={history.title}
        body={history.body}
        image={history.image}
        alt={history.alt}
        imageSide="left"
        tone="paper"
      />
      <SplitBand
        id="equipe"
        title={team.title}
        body={team.body}
        image={team.image}
        alt={team.alt}
        imageSide="right"
        href={team.href}
        cta={team.cta}
        tone="cream"
      />
      <Objectives />
    </>
  );
}
