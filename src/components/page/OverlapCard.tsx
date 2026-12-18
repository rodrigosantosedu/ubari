import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";

type Fact = { value: string; label: string };

type OverlapCardProps = {
  title: string;
  lead?: string;
  items: readonly Fact[];
};

/** Cartão branco sobreposto ao hero (padrão Kurotel/home). */
export function OverlapCard({ title, lead, items }: OverlapCardProps) {
  return (
    <section className="relative z-10 pb-12 md:pb-20">
      <div className="container-ubari">
        <FadeIn className="mx-auto -mt-20 max-w-[1100px] rounded-[4px] bg-white px-5 py-7 text-center shadow-[0_8px_24px_rgba(0,0,0,0.12)] md:px-8">
          <h2 className="text-h2 mx-auto mt-5 max-w-[22ch] text-balance">{title}</h2>
          {lead ? (
            <p className="text-body mx-auto mt-4 max-w-[62ch] text-ink-soft">{lead}</p>
          ) : null}
          <div
            className={cn(
              "mt-6 grid gap-10 pb-4 md:gap-0 md:divide-x md:divide-line",
              items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            )}
          >
            {items.map((item) => (
              <div key={item.value + item.label} className="md:px-8">
                <p
                  className={cn(
                    "font-serif tracking-[-0.01em]",
                    item.value.length > 6
                      ? "text-[40px] leading-[1.2] md:text-[44px] md:leading-[71px]"
                      : "text-[48px] leading-[1.16] md:text-[61px] md:leading-[71px]"
                  )}
                >
                  {item.value}
                </p>
                <p className="mx-auto mt-2 max-w-[26ch] text-[15px] leading-[22.5px] text-ink-soft">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
