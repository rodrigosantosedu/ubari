import type { Metadata } from "next";
import { getSpecialty } from "@/content/specialties";
import { SpecialtyPage } from "@/components/specialty/SpecialtyPage";

const specialty = getSpecialty("avaliacao-psicologica")!;

export const metadata: Metadata = {
  title: specialty.label,
  description: specialty.metaDescription,
};

export default function AvaliacaoPsicologicaPage() {
  return <SpecialtyPage specialty={specialty} />;
}
