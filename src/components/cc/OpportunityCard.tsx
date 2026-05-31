import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { SkillChip } from "./SkillChip";
import { UserAvatar } from "./UserAvatar";
import type { Opportunity } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const categoryStyles: Record<string, string> = {
  Hackathon: "bg-primary-light text-[color:var(--primary-hover)]",
  Freelance: "bg-emerald-50 text-emerald-700",
  Startup: "bg-violet-50 text-violet-700",
  Bootcamp: "bg-amber-50 text-amber-700",
  "Open Source": "bg-rose-50 text-rose-700",
};

export function OpportunityCard({ opp }: { opp: Opportunity }) {
  const isBootcamp = opp.category === "Bootcamp";
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-soft"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
            categoryStyles[opp.category],
          )}
        >
          {opp.category}
        </span>
        {opp.deadline && (
          <span className="font-mono text-[11px] text-muted-foreground">
            ⏱ {opp.deadline}
          </span>
        )}
      </div>

      <h3 className="font-sans text-[17px] font-semibold leading-snug text-foreground">
        {opp.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-muted-foreground">
        {opp.description}
      </p>

      {isBootcamp && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
          <span className="rounded-full bg-surface px-2 py-0.5 text-muted-foreground">
            Conducted by <span className="font-semibold text-foreground">{opp.conductedBy}</span>
          </span>
          {opp.date && (
            <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-muted-foreground">
              {opp.date}
            </span>
          )}
          {opp.free && (
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
              Free
            </span>
          )}
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-1.5">
        {opp.skills.map((s) => (
          <SkillChip key={s} label={s} />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
        <div className="flex items-center gap-2">
          <UserAvatar name={opp.postedBy} size={28} />
          <div className="text-[12px] leading-tight">
            <div className="font-semibold text-foreground">{opp.postedBy}</div>
            <div className="text-muted-foreground">{opp.postedAgo}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="inline-flex items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground">
            <MessageSquare size={16} strokeWidth={1.75} />
          </button>
          <button className="rounded-full bg-primary px-3.5 py-1.5 text-[12px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover">
            {isBootcamp ? "Register" : "Apply Now"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
