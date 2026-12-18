import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type CtaBandProps = {
  title?: string;
  body?: string;
  image?: string;
  alt?: string;
  position?: string;
};

/** Fechamento de página: foto em largura total + dois botões, como o bloco "Fale conosco" da home. */
export function CtaBand({
  title = "Dê o primeiro passo",
  body = "Conte o que te trouxe até aqui. Nossa equipe indica o profissional mais adequado para você.",
  image = "/images/ubari/home-banner-sacada.jpg",
  alt = "Recepção da Ubari",
  position = "center",
}: CtaBandProps) {
  return (
    <section className="relative flex min-h-[460px] items-center justify-center overflow-hidden text-center text-white md:min-h-[520px]">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden />
      <FadeIn className="container-ubari relative z-10 flex flex-col items-center py-20">
        <h2 className="text-h2 max-w-[18ch] text-balance text-white">{title}</h2>
        <p className="text-body mt-4 max-w-[48ch] text-white/90">{body}</p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Link href="/agendar" className="btn-pill-light">
            Agendar sessão
          </Link>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-light"
          >
            Falar no WhatsApp
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
