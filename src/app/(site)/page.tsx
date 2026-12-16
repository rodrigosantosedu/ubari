import { Hero } from "@/components/home/Hero";
import { SplitBand } from "@/components/home/SplitBand";
import { FullBleed } from "@/components/home/FullBleed";
import { Objectives } from "@/components/home/Objectives";
import { Differentials } from "@/components/home/Differentials";
import { SpaceGallery } from "@/components/home/SpaceGallery";
import { site } from "@/content/site";
import { history, team } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SplitBand
        compact
        title={site.manifesto}
        body={site.puv}
        image="/images/ubari/home-saude-fachada.jpg"
        alt="Fachada do casarão da Ubari no Taquaral"
        imageSide="right"
        href="/agendar"
        cta="Agendar consulta"
      />
      <FullBleed
        eyebrow="Ubari · Taquaral, Campinas"
        title="uma história com mais de 14 anos."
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
      />
      <Objectives />
      <Differentials />
      <SpaceGallery />
    </>
  );
}
