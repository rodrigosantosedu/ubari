"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    image: "/images/ubari/hero-fachada.jpg",
    alt: "Fachada do casarão da Ubari no Taquaral, Campinas",
    title: "Espaço de Parada e Acolhimento",
    body: "UBARI é o Melhor Espaço de Psicologia e Saúde de Campinas. Dedicado ao Equilíbrio Emocional, Reencontro de Si e Construção de uma Vida Mais Saudável.",
  },
  {
    image: "/images/ubari/hero-recepcao.jpg",
    alt: "Recepção da Ubari",
    title: "Acolhimento, Autoconhecimento e Equilíbrio",
    body: "UBARI, onde cada detalhe e cada interação é pensada em VOCÊ! Seu Desenvolvimento, Regulação e Transformação recebem de nossa Equipe todo o cuidado que você merece.",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative flex h-[45rem] items-end justify-center overflow-hidden text-center text-white min-[480px]:h-auto min-[480px]:max-h-[75vh] min-[480px]:min-h-[75vh] min-[480px]:items-center min-[1920px]:max-h-[70vh] min-[1920px]:min-h-[70vh]">
      {slides.map((slide, i) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={i === 0}
          quality={50}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_13%,rgba(0,0,0,0.11)_79%),linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.3))]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-start px-6 pb-16 text-left min-[480px]:pb-0">
        <h1 className="font-serif text-[42px] font-bold leading-[1.1] tracking-[-0.01em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.65)] min-[480px]:text-[61px] min-[480px]:leading-[71px]">
          {slides[index].title}
        </h1>
        <p className="mt-4 max-w-[720px] font-sans text-base font-normal leading-relaxed text-white/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] min-[480px]:text-lg">
          {slides[index].body}
        </p>
        <div className="mt-[25px] flex flex-col items-start gap-[18px] min-[480px]:flex-row min-[480px]:gap-[25px]">
          <Link href="/#contato" className="btn-outline-light">
            Fale conosco
          </Link>
        </div>
      </div>
    </section>
  );
}
