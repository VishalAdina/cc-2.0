import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <div className="mb-3 font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-primary">
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-[40px] leading-[1.1] tracking-tight text-foreground md:text-[48px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground md:text-[18px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
