import type { Metadata } from "next";
import { getSpecialty } from "@/content/specialties";
import { SpecialtyPage } from "@/components/specialty/SpecialtyPage";

const specialty = getSpecialty("psicologia")!;

export const metadata: Metadata = {
  title: specialty.label,
  description: specialty.metaDescription,
};

export default function PsicologiaPage() {
  return <SpecialtyPage specialty={specialty} />;
}
