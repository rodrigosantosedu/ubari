import { Hero } from "@/components/home/Hero";
import { SplitBand } from "@/components/home/SplitBand";
import { FullBleed } from "@/components/home/FullBleed";
import { Differentials } from "@/components/home/Differentials";
import { SpaceGallery } from "@/components/home/SpaceGallery";
import { site } from "@/content/site";
import { team } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SplitBand
        compact
        title={site.manifesto}
        body={site.puv}
        image="/images/espaco/fachada.png"
        alt="Fachada do casarão da Ubari no Taquaral"
        imageSide="right"
        href="/agendar"
        cta="Agendar consulta"
      />
      <FullBleed
        eyebrow="Ubari · Taquaral, Campinas"
        title={site.tagline}
        body={[
          "Para Você se Lembrar que a Vida acontece AGORA!",
          "Todo dia com começo, meio e fim",
        ]}
        image="/images/espaco/sacada.png"
        alt="Sacada e área externa da Ubari"
        primaryHref="/a-ubari"
        primaryLabel="Conheça a Ubari"
        secondaryHref="/#contato"
        secondaryLabel="Fale conosco"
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
      <Differentials />
      <SpaceGallery />
    </>
  );
}
