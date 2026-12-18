import { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.siteUrl;
  const staticRoutes = [
    "",
    "/a-ubari",
    "/psicologia",
    "/nutricao",
    "/psicopedagogia",
    "/avaliacao-psicologica",
    "/atendimentos/adultos",
    "/atendimentos/infantil-e-familia",
    "/atendimentos/online",
    "/espaco",
    "/contato",
    "/agendar",
    "/politica-de-privacidade",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return staticRoutes;
}
