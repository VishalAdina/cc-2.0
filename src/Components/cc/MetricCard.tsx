import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function MetricCard({
  label,
  value,
  trend,
  icon: Icon,
  tone = "blue",
  className,
}: {
  label: string;
  value: string | number;
  trend?: string;
  icon: LucideIcon;
  tone?: "blue" | "green" | "amber" | "violet";
  className?: string;
}) {
  const toneMap: Record<string, { chip: string; glow: string }> = {
    blue: { chip: "bg-gradient-to-br from-primary to-[var(--accent-violet)] text-white", glow: "from-primary/30 to-[var(--accent-violet)]/30" },
    green: { chip: "bg-gradient-to-br from-emerald-500 to-[var(--accent-cyan)] text-white", glow: "from-emerald-400/30 to-cyan-400/30" },
    amber: { chip: "bg-gradient-to-br from-amber-500 to-[var(--accent-pink)] text-white", glow: "from-amber-400/30 to-pink-400/30" },
    violet: { chip: "bg-gradient-to-br from-[var(--accent-violet)] to-[var(--accent-pink)] text-white", glow: "from-violet-400/30 to-pink-400/30" },
  };
  const t = toneMap[tone];
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-card-hover",
        className,
      )}
    >
      <div className={cn("pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100", t.glow)} />
      <div className={cn("mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl shadow-glow", t.chip)}>
        <Icon className="h-4.5 w-4.5" strokeWidth={2} size={18} />
      </div>
      <div className="font-mono text-[28px] font-bold leading-none text-foreground">{value}</div>
      <div className="mt-1.5 text-[13px] text-muted-foreground">{label}</div>
      {trend && (
        <div className="mt-2 text-[12px] font-semibold text-emerald-600">{trend}</div>
      )}
    </div>
  );
}
