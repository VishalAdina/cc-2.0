import { cn } from "@/lib/utils";

export function SkillChip({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-primary-light px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[color:var(--primary-hover)]",
        className,
      )}
    >
      {label}
    </span>
  );
}
