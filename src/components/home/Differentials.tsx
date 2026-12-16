import Image from "next/image";
import Link from "next/link";
import { differentials } from "@/content/home";
import { Carousel, CarouselSlide } from "@/components/ui/Carousel";

export function Differentials() {
  return (
    <section className="bg-white pb-8 pt-16 min-[480px]:pb-10 min-[480px]:pt-[66px]">
      <div className="mx-[5%] min-[1920px]:mx-[10%]">
        <p className="eyebrow">Serviços</p>
        <h2 className="mt-4 font-serif text-[36px] font-normal leading-[1.25] tracking-[-0.02em] min-[480px]:text-[39px] min-[480px]:leading-[49px]">
          Detalhes de nossos serviços e estrutura
        </h2>
      </div>

      <div className="mt-8">
        <Carousel showDots={false} showArrows dragFree trackClassName="pl-[5%] min-[1920px]:pl-[10%]">
          {differentials.map((item) => (
            <CarouselSlide key={item.title} className="w-[280px] min-[480px]:w-[300px]">
              <Link
                href={item.href}
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[28px] text-left"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  quality={50}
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
              </Link>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
