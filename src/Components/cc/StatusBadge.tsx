import { cn } from "@/lib/utils";

type Status =
  | "applied"
  | "shortlisted"
  | "rejected"
  | "open"
  | "filled"
  | "registered"
  | "online";

const styles: Record<Status, string> = {
  applied: "bg-primary-light text-[color:var(--primary-hover)]",
  shortlisted: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-600",
  open: "bg-emerald-50 text-emerald-700",
  filled: "bg-zinc-100 text-zinc-600",
  registered: "bg-amber-50 text-amber-700",
  online: "bg-emerald-50 text-emerald-700",
};

const labels: Record<Status, string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
  open: "Open",
  filled: "Filled",
  registered: "Registered",
  online: "Online",
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
        styles[status],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {labels[status]}
    </span>
  );
}
