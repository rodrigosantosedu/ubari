import type { SpecialtyContent } from "@/content/specialties";
import { pickFaq, specialtyExtras } from "@/content/specialty-extras";
import { PageHero } from "@/components/page/PageHero";
import { OverlapCard } from "@/components/page/OverlapCard";
import { FeatureCards } from "@/components/page/FeatureCards";
import { ThemeChips } from "@/components/page/ThemeChips";
import { Steps } from "@/components/page/Steps";
import { CtaBand } from "@/components/page/CtaBand";
import { SplitBand } from "@/components/home/SplitBand";
import { FaqSection } from "@/components/home/FaqSection";
import { SpecialtyApproaches } from "@/components/specialty/SpecialtyApproaches";

type SpecialtyPageProps = {
  specialty: SpecialtyContent;
};

/**
 * Abertura → cartão sobreposto → institucional (duas colunas)
 * → abordagens / cards de serviço → temas → passo a passo → FAQ → CTA.
 */
export function SpecialtyPage({ specialty }: SpecialtyPageProps) {
  const extras = specialtyExtras[specialty.slug];
  const { story } = specialty;
  // Alterna fundos a partir da faixa institucional (paper) para separar as seções.
  let cream = false;
  const nextTone = () => {
    cream = !cream;
    return cream ? ("cream" as const) : ("paper" as const);
  };

  const tones = {
    approaches: specialty.approaches ? nextTone() : null,
    cards: specialty.serviceCards ? nextTone() : null,
    themes: specialty.themes ? nextTone() : null,
    steps: nextTone(),
    faq: nextTone(),
  };

  return (
    <>
      <PageHero
        eyebrow={extras.eyebrow}
        title={specialty.hero.title}
        body={specialty.hero.body}
        image={specialty.hero.image}
        alt={specialty.hero.alt}
        position={extras.heroPosition}
        actions={[
          { href: "/agendar", label: "Agendar sessão" },
          { href: "#contato", label: "Fale conosco" },
        ]}
      />

      <OverlapCard
        title={extras.facts.title}
        lead={extras.facts.lead}
        items={extras.facts.items}
      />

      <SplitBand
        eyebrow={story.eyebrow}
        title={story.title}
        body={story.body}
        image={story.image}
        alt={story.alt}
        position={extras.storyPosition}
        imageSide="right"
        href="/agendar"
        cta="Agendar sessão"
      />

      {specialty.approaches ? (
        <SpecialtyApproaches
          title={specialty.approaches.title}
          items={specialty.approaches.items}
        />
      ) : null}

      {specialty.serviceCards ? (
        <FeatureCards
          eyebrow="Como podemos ajudar"
          title={specialty.serviceCards.title ?? "Como podemos ajudar"}
          items={specialty.serviceCards.items}
          tone={tones.cards ?? "cream"}
        />
      ) : null}

      {specialty.themes ? (
        <ThemeChips
          title={extras.themesTitle}
          groups={specialty.themes.groups}
          tone={tones.themes ?? "cream"}
        />
      ) : null}

      <Steps tone={tones.steps} />

      <FaqSection items={pickFaq(extras.faq)} id="faq" tone={tones.faq} />

      <CtaBand {...extras.cta} />
    </>
  );
}
