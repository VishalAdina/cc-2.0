import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { OpportunityCard } from "@/components/cc/OpportunityCard";
import { opportunities } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/opportunities")({
  component: OpportunitiesPage,
});

const TABS = ["All", "Hackathons", "Freelance", "Startups", "Bootcamps & Workshops", "Open Source"] as const;

function OpportunitiesPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");

  const filtered = opportunities.filter((o) => {
    if (tab === "All") return true;
    if (tab === "Hackathons") return o.category === "Hackathon";
    if (tab === "Freelance") return o.category === "Freelance";
    if (tab === "Startups") return o.category === "Startup";
    if (tab === "Bootcamps & Workshops") return o.category === "Bootcamp";
    if (tab === "Open Source") return o.category === "Open Source";
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Opportunities"
        subtitle="Hackathons, freelance gigs, bootcamps, startup ideas, and more — posted by your campus community."
        action={
          <button className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">
            <Plus size={16} strokeWidth={2}/> Post Opportunity
          </button>
        }
      />

      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors",
              tab === t
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground hover:bg-surface hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-[13px]">
        <select className="h-9 rounded-lg border border-border bg-card px-3 font-sans text-foreground">
          <option>All Skills</option><option>React</option><option>Python</option><option>Node.js</option>
        </select>
        <select className="h-9 rounded-lg border border-border bg-card px-3 font-sans text-foreground">
          <option>Posted: Anytime</option><option>Today</option><option>This Week</option><option>This Month</option>
        </select>
        <select className="h-9 rounded-lg border border-border bg-card px-3 font-sans text-foreground">
          <option>Sort: Latest</option><option>Most Popular</option><option>Deadline Soon</option>
        </select>
      </div>

      <motion.div
        initial="hidden" animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        className="grid grid-cols-1 gap-5 lg:grid-cols-2"
      >
        {filtered.map((o) => (
          <motion.div key={o.id} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}>
            <OpportunityCard opp={o} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
