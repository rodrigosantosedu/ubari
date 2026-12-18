"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { differentials } from "@/content/home";

export function Differentials() {
  const scroller = useRef<HTMLDivElement>(null);

  function scrollByDir(direction: number) {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * Math.min(el.clientWidth * 0.8, 380),
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <section className="overflow-hidden bg-paper py-12 md:py-16">
      <div className="container-ubari flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="eyebrow">Serviços</p>
          <h2 className="text-h2 mt-4 max-w-[18ch] text-ink sm:max-w-[16ch]">
            Detalhes de nossos serviços e estrutura
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Serviço anterior"
            onClick={() => scrollByDir(-1)}
          >
            <Chevron className="rotate-180" />
          </button>
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Próximo serviço"
            onClick={() => scrollByDir(1)}
          >
            <Chevron />
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        className="bleed-scroll no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain py-6"
      >
        {differentials.map((item) => (
          <article
            key={item.title}
            className="w-[min(350px,82vw)] shrink-0 snap-start"
          >
            <Link
              href={item.href}
              className="group flex h-full flex-col overflow-hidden rounded-[4px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
            >
              <div className="relative h-[224px] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="350px"
                  className="img-zoom object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-h3 text-ink">{item.title}</h3>
                <p className="text-small mt-2 text-ink-soft">{item.summary}</p>
                <span className="link-underline mt-4 inline-block self-start text-small">
                  Ver detalhes →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-4 w-4 ${className ?? ""}`} aria-hidden>
      <path
        d="M9 5l7 7-7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
