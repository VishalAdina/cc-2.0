import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus } from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { clubs } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/clubs")({
  component: ClubsPage,
});

const CATEGORIES = ["All", "Tech", "Cultural", "Sports"] as const;

function ClubsPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [q, setQ] = useState("");
  const [joined, setJoined] = useState<Set<string>>(new Set(["c1"]));

  const filtered = clubs.filter(
    (c) =>
      (cat === "All" || c.category === cat) &&
      c.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Clubs"
        subtitle="Discover and join student-run clubs and societies."
        action={
          <button className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">
            <Plus size={15} strokeWidth={2} /> Start a club
          </button>
        }
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors",
                cat === c
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:bg-surface hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex h-9 w-full items-center gap-2 rounded-full border border-border bg-card px-3.5 md:w-72">
          <Search size={15} className="text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search clubs..."
            className="flex-1 bg-transparent text-[13px] focus:outline-none"
          />
        </div>
      </div>

      <motion.div
        initial="hidden" animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((c) => {
          const isJoined = joined.has(c.id);
          return (
            <motion.div
              key={c.id}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              className="rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
            >
              <div className="flex items-start gap-3">
                <UserAvatar name={c.name} size={56} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans text-[15px] font-semibold text-foreground">{c.name}</h3>
                  <div className="mt-1 flex items-center gap-2 text-[12px]">
                    <span className="rounded-full bg-primary-light px-2 py-0.5 font-bold uppercase text-primary">{c.category}</span>
                    <span className="text-muted-foreground">{c.members} members</span>
                    <span className={cn("h-2 w-2 rounded-full", c.active ? "bg-emerald-500" : "bg-zinc-300")}/>
                  </div>
                </div>
              </div>
              <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{c.description}</p>
              <button
                onClick={() => {
                  const next = new Set(joined);
                  if (isJoined) next.delete(c.id); else next.add(c.id);
                  setJoined(next);
                }}
                className={cn(
                  "mt-4 w-full rounded-full py-2 text-[13px] font-semibold transition-colors",
                  isJoined
                    ? "border border-border bg-surface text-foreground hover:bg-card"
                    : "bg-primary text-primary-foreground hover:bg-primary-hover",
                )}
              >
                {isJoined ? "Joined" : "Join"}
              </button>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
