import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden text-center text-white">
      <Image
        src="/images/ubari/hero-fachada.jpg"
        alt="Fachada do casarão da Ubari no Taquaral, Campinas"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_60%]"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.35)_46%,rgba(0,0,0,0.28)_100%)]"
        aria-hidden
      />

      <div className="container-ubari relative z-10 flex flex-col items-center">
        <h1 className="text-h1 max-w-[750px] text-balance text-white">
          Espaço de Parada e Acolhimento
        </h1>
        <p className="text-body mt-5 max-w-[46ch] text-white/90">
          Dedicado ao equilíbrio emocional, ao reencontro de si e à construção
          de uma vida mais saudável.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Link href="/#contato" className="btn-pill-light">
            Fale conosco
          </Link>
          <Link href="/a-ubari" className="btn-pill-light">
            Conheça a Ubari
          </Link>
        </div>
      </div>
    </section>
  );
}
