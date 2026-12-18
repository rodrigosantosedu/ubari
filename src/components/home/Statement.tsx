import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { FadeIn } from "@/components/ui/FadeIn";

const specialties = [
  { label: "Psicologia", href: "/psicologia" },
  { label: "Nutrição", href: "/nutricao" },
  { label: "Psicopedagogia", href: "/psicopedagogia" },
  { label: "Neuropsicologia", href: "/avaliacao-psicologica" },
] as const;

export function Statement() {
  return (
    <section className="bg-paper py-12 md:py-16">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-[30px] md:pl-[5%] min-[1920px]:pl-[10%]">
        <FadeIn className="px-[5%] md:w-[39%] md:shrink-0 md:px-0">
          <p className="eyebrow">Ubari</p>
          <h2 className="text-h2 mt-4 text-ink">{site.manifesto}</h2>
          <div className="text-body mt-4 space-y-4 text-ink">
            {site.puv.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {specialties.map((item) => (
              <Link key={item.href} href={item.href} className="chip">
                {item.label}
              </Link>
            ))}
          </div>
          <Link href="/agendar" className="btn-pill mt-[30px]">
            Agendar consulta
          </Link>
        </FadeIn>

        <FadeIn delay={0.08} className="w-full md:min-w-0 md:flex-1">
          <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:h-[512px]">
            <Image
              src="/images/ubari/home-saude-fachada.jpg"
              alt="Fachada do casarão da Ubari no Taquaral, Campinas"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
