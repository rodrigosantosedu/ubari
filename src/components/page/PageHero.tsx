import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Action = { href: string; label: string };

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  image: string;
  alt: string;
  /** CSS object-position do foco da foto, ex. "center 40%". */
  position?: string;
  actions?: readonly Action[];
  size?: "default" | "compact";
};

/** Abertura das páginas internas — mesma geometria do hero da home (centrado, overlay, pills). */
export function PageHero({
  eyebrow,
  title,
  body,
  image,
  alt,
  position = "center",
  actions,
  size = "default",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative flex items-center justify-center overflow-hidden text-center text-white",
        size === "compact"
          ? "min-h-[420px] md:min-h-[480px]"
          : "min-h-[520px] md:min-h-[576px]"
      )}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.38)_46%,rgba(0,0,0,0.3)_100%)]"
        aria-hidden
      />
      <div className="container-ubari relative z-10 flex flex-col items-center pb-28 pt-28 md:pb-32">
        {eyebrow ? <p className="eyebrow eyebrow-light mb-5">{eyebrow}</p> : null}
        <h1 className="text-h1 max-w-[750px] text-balance text-white">{title}</h1>
        {body ? (
          <p className="text-body mt-5 max-w-[52ch] text-white/90">{body}</p>
        ) : null}
        {actions && actions.length > 0 ? (
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            {actions.map((action) => (
              <Link key={action.href} href={action.href} className="btn-pill-light">
                {action.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
