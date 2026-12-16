import Image from "next/image";

type SpecialtyHeroProps = {
  title: string;
  body: string;
  image: string;
  alt: string;
};

/** detalhe_1 — hero full-bleed com título e texto centralizados */
export function SpecialtyHero({ title, body, image, alt }: SpecialtyHeroProps) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden text-center text-white min-[480px]:min-h-[75vh]">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        quality={50}
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_13%,rgba(0,0,0,0.11)_79%),linear-gradient(rgba(0,0,0,0.35),rgba(0,0,0,0.35))]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex max-w-[800px] flex-col items-center px-6 py-28 pt-36 min-[480px]:py-32">
        <h1 className="font-serif text-[36px] font-normal leading-[1.2] tracking-[-0.01em] text-white min-[480px]:text-[48px] min-[480px]:leading-[1.15] min-[992px]:text-[56px]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl font-sans text-base font-light leading-[1.7] text-white/90 min-[480px]:text-lg">
          {body}
        </p>
      </div>
    </section>
  );
}
