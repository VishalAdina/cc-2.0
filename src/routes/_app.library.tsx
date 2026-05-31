import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Upload } from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { ResourceCard } from "@/components/cc/ResourceCard";
import { resources } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/library")({
  component: LibraryPage,
});

function LibraryPage() {
  const [source, setSource] = useState<"student" | "professor">("student");
  const filtered = resources.filter((r) => r.source === source);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resource Library"
        subtitle="Notes, papers, and study materials — shared by students and professors."
      />

      <div className="relative mx-auto w-full max-w-2xl">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={18} strokeWidth={1.75}/>
        <input
          className="h-12 w-full rounded-full border-[1.5px] border-border bg-card pl-12 pr-12 text-[14px] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
          placeholder="Search notes, subjects, topics..."
        />
        <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground hover:bg-surface hover:text-foreground">
          <SlidersHorizontal size={16} strokeWidth={1.75}/>
        </button>
      </div>

      <div className="flex justify-center gap-2">
        {(["student", "professor"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSource(s)}
            className={cn(
              "h-10 rounded-full px-5 text-[13px] font-semibold transition-colors",
              source === s
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground hover:bg-surface hover:text-foreground",
            )}
          >
            By {s === "student" ? "Students" : "Professors"}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-[13px]">
        <select className="h-9 rounded-lg border border-border bg-card px-3"><option>All Subjects</option><option>OS</option><option>DBMS</option><option>DSA</option><option>ML</option></select>
        <select className="h-9 rounded-lg border border-border bg-card px-3"><option>All Years</option><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select>
        <select className="h-9 rounded-lg border border-border bg-card px-3"><option>Sort: Latest</option><option>Most Downloaded</option><option>Top Rated</option></select>
      </div>

      <motion.div
        key={source}
        initial="hidden" animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((r) => (
          <motion.div key={r.id} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}>
            <ResourceCard resource={r} />
          </motion.div>
        ))}
      </motion.div>

      <button
        className="fixed bottom-6 right-6 z-30 inline-flex h-14 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground shadow-card-hover transition-all hover:bg-primary-hover hover:shadow-soft"
        title="Upload Notes"
      >
        <Upload size={18} strokeWidth={1.75}/> Upload Notes
      </button>
    </div>
  );
}
