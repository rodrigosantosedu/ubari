import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";

type SectionIntroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionIntroProps) {
  return (
    <FadeIn
      className={cn(
        "max-w-[720px]",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className={cn("text-h2 text-balance text-ink", eyebrow && "mt-4")}>{title}</h2>
      {description ? <p className="text-body mt-4 text-ink-soft">{description}</p> : null}
    </FadeIn>
  );
}
