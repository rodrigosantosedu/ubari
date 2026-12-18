"use client";

import { useState } from "react";
import { faq } from "@/content/faq";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionIntro } from "@/components/page/SectionIntro";
import { cn } from "@/lib/cn";

export function FaqSection({
  items = faq,
  id = "faq",
  title = "Perguntas frequentes",
  tone = "paper",
}: {
  items?: typeof faq;
  id?: string;
  title?: string;
  tone?: "paper" | "cream";
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id={id}
      className={cn("py-12 md:py-20", tone === "cream" ? "bg-cream" : "bg-paper")}
    >
      <div className="container-ubari">
        <SectionIntro eyebrow="Dúvidas" title={title} className="mb-10 md:mb-12" />
        <FadeIn className="mx-auto max-w-[820px]">
          <ul className="border-b border-ink/15">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.question} className="border-t border-ink/15">
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-6 py-6 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[20px] leading-[1.3] text-ink md:text-[24px]">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "mt-1 shrink-0 text-2xl leading-none text-ink transition-transform duration-300",
                        isOpen && "rotate-45"
                      )}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-body max-w-[62ch] pb-6 text-ink-soft">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
