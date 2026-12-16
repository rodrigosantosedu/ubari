import type { SpecialtyContent } from "@/content/specialties";
import { SpecialtyHero } from "@/components/specialty/SpecialtyHero";
import { SpecialtyStats } from "@/components/specialty/SpecialtyStats";
import { SpecialtyStory } from "@/components/specialty/SpecialtyStory";
import { SpecialtyApproaches } from "@/components/specialty/SpecialtyApproaches";
import { SpecialtyServiceCards } from "@/components/specialty/SpecialtyServiceCards";
import { SpecialtyThemes } from "@/components/specialty/SpecialtyThemes";

type SpecialtyPageProps = {
  specialty: SpecialtyContent;
};

/**
 * Montagem por especialidade:
 * 1 abertura → 2 indicadores (opcional) → 3 institucional
 * → 4 abordagens ou 6 cards de serviço → 5 grade de temas (opcional)
 */
export function SpecialtyPage({ specialty }: SpecialtyPageProps) {
  return (
    <>
      <SpecialtyHero {...specialty.hero} />

      {specialty.stats ? (
        <SpecialtyStats title={specialty.stats.title} stats={specialty.stats.items} />
      ) : null}

      <SpecialtyStory {...specialty.story} />

      {specialty.approaches ? (
        <SpecialtyApproaches
          title={specialty.approaches.title}
          items={specialty.approaches.items}
        />
      ) : null}

      {specialty.serviceCards ? (
        <SpecialtyServiceCards
          title={specialty.serviceCards.title}
          items={specialty.serviceCards.items}
        />
      ) : null}

      {specialty.themes ? (
        <SpecialtyThemes
          title={specialty.themes.title}
          groups={specialty.themes.groups}
        />
      ) : null}
    </>
  );
}
