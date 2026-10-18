"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { differentials } from "@/content/home";
import { Carousel, CarouselSlide } from "@/components/ui/Carousel";

type Differential = (typeof differentials)[number];

export function Differentials() {
  const [selected, setSelected] = useState<Differential | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section className="bg-white py-16 min-[480px]:py-[66px]">
      <div className="mx-[5%] min-[1920px]:mx-[10%]">
        <h2 className="font-serif text-[36px] font-normal leading-[1.25] tracking-[-0.02em] min-[480px]:text-[39px] min-[480px]:leading-[49px]">
          UBARI SEU ESPAÇO
        </h2>
      </div>

      <div className="mt-8">
        <Carousel showDots={false} showArrows dragFree trackClassName="pl-[5%] min-[1920px]:pl-[10%]">
          {differentials.map((item) => (
            <CarouselSlide key={item.title} className="w-[280px] min-[480px]:w-[300px]">
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[28px] text-left"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                  <p className="w-fit rounded-full bg-black/45 px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[3px] text-white">
                    Ubari
                  </p>
                  <div>
                    <h3 className="font-serif text-[22px] font-normal leading-[1.3] text-white min-[480px]:text-[25px] min-[480px]:leading-[35px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 min-h-[44px] font-sans text-sm leading-[22px] text-white/90">
                      {item.summary}
                    </p>
                    <p className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[3px] text-ubari-gold">
                      Ver detalhes →
                    </p>
                  </div>
                </div>
              </button>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-4 sm:items-center"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[28px] bg-ubari-cream p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id={titleId}
                className="font-serif text-[25px] font-normal leading-[35px] text-ubari-ink"
              >
                {selected.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="shrink-0 font-sans text-sm text-ubari-mute transition-colors hover:text-ubari-ink"
                aria-label="Fechar"
              >
                Fechar
              </button>
            </div>
            <p className="mt-4 font-sans text-base leading-[26px] text-ubari-ink">
              {selected.description}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
