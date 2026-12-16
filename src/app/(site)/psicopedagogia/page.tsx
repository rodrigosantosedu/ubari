import type { Metadata } from "next";
import { getSpecialty } from "@/content/specialties";
import { SpecialtyPage } from "@/components/specialty/SpecialtyPage";

const specialty = getSpecialty("psicopedagogia")!;

export const metadata: Metadata = {
  title: specialty.label,
  description: specialty.metaDescription,
};

export default function PsicopedagogiaPage() {
  return <SpecialtyPage specialty={specialty} />;
}
