import Image from "next/image";

type SpecialtyStoryProps = {
  eyebrow?: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

/** detalhe_3 — full-bleed institucional */
export function SpecialtyStory({
  eyebrow,
  title,
  body,
  image,
  alt,
}: SpecialtyStoryProps) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden text-center text-white">
      <Image src={image} alt={alt} fill quality={50} sizes="100vw" className="object-cover" />
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_13%,rgba(0,0,0,0.11)_79%),linear-gradient(rgba(0,0,0,0.35),rgba(0,0,0,0.35))]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex max-w-[800px] flex-col items-center px-6 py-24">
        {eyebrow ? (
          <p className="font-sans text-[10px] font-medium uppercase tracking-[3px] text-white">
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={`font-serif text-[36px] font-normal leading-[1.15] tracking-[-0.01em] text-white min-[480px]:text-[48px] min-[992px]:text-[56px] min-[992px]:leading-[1.1] ${
            eyebrow ? "mt-4" : ""
          }`}
        >
          {title}
        </h2>
        <p className="mt-6 max-w-xl font-sans text-base leading-[26px] text-white">
          {body}
        </p>
      </div>
    </section>
  );
}
