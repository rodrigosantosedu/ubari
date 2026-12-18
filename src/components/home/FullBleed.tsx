import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";

type FullBleedProps = {
  eyebrow: string;
  title: string;
  body: string | readonly string[];
  image: string;
  alt: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export function FullBleed({
  eyebrow,
  title,
  body,
  image,
  alt,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: FullBleedProps) {
  const paragraphs = typeof body === "string" ? [body] : body;

  return (
    <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden text-center text-white">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.35)_50%,rgba(0,0,0,0.28)_100%)]"
        aria-hidden
      />
      <FadeIn className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center px-6 py-24">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h2 className="text-h2 mt-5 max-w-[16ch] text-white">{title}</h2>
        <div className="text-body mt-5 max-w-[46ch] space-y-2 text-white/90">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Link href={primaryHref} className="btn-pill-light">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="btn-pill-light">
            {secondaryLabel}
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
