import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { FadeIn } from "@/components/ui/FadeIn";

type SplitBandProps = {
  id?: string;
  eyebrow?: string;
  items?: readonly string[];
  position?: string;
  /** Imagem acompanha a altura do texto (textos longos). */
  stretch?: boolean;
  title: string;
  body: string | readonly string[];
  image: string;
  alt: string;
  imageSide?: "left" | "right";
  href?: string;
  cta?: string;
  tone?: "paper" | "cream";
};

export function SplitBand({
  id,
  eyebrow,
  items,
  position = "center",
  stretch = false,
  title,
  body,
  image,
  alt,
  imageSide = "right",
  href,
  cta,
  tone = "paper",
}: SplitBandProps) {
  const paragraphs = typeof body === "string" ? [body] : body;
  const imageFirst = imageSide === "left";

  return (
    <section
      id={id}
      className={cn(
        "py-12 md:py-16",
        tone === "cream" ? "bg-cream" : "bg-paper"
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-8 md:justify-between md:gap-[30px]",
          stretch ? "md:items-stretch" : "md:items-start",
          imageFirst
            ? "md:flex-row-reverse md:pr-[5%] min-[1920px]:pr-[10%]"
            : "md:flex-row md:pl-[5%] min-[1920px]:pl-[10%]"
        )}
      >
        <FadeIn className="px-[5%] md:w-[39%] md:shrink-0 md:px-0">
          {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
          <h2 className="text-h2 text-ink">{title}</h2>
          <div className="text-body mt-4 space-y-4 text-ink">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {items && items.length > 0 ? (
            <ul className="mt-6 space-y-3">
              {items.map((item) => (
                <li key={item} className="text-body flex gap-3 text-ink">
                  <span
                    className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-gold-deep"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {href && cta ? (
            <Link href={href} className="btn-pill mt-[30px]">
              {cta}
            </Link>
          ) : null}
        </FadeIn>

        <FadeIn delay={0.08} className="w-full md:min-w-0 md:flex-1">
          <div
            className={cn(
              "relative aspect-[4/3] w-full overflow-hidden md:aspect-auto",
              stretch ? "md:h-full md:min-h-[512px]" : "md:h-[512px]"
            )}
          >
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
