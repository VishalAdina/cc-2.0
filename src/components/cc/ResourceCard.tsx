import { motion } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";
import { UserAvatar } from "./UserAvatar";
import type { Resource } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const typeColor: Record<string, string> = {
  PDF: "bg-red-50 text-red-600",
  DOC: "bg-primary-light text-[color:var(--primary-hover)]",
  PPT: "bg-amber-50 text-amber-600",
};

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-soft"
    >
      <div className="mb-3 flex items-start justify-between">
        <div
          className={cn(
            "inline-flex h-8 w-8 items-center justify-center rounded-md font-mono text-[10px] font-bold",
            typeColor[resource.type],
          )}
        >
          <FileText size={16} strokeWidth={2} />
        </div>
        <span className="font-mono text-[11px] font-semibold text-muted-foreground">
          ↓ {resource.downloads}
        </span>
      </div>

      <h3 className="line-clamp-2 font-sans text-[15px] font-semibold leading-snug text-foreground">
        {resource.title}
      </h3>

      <div className="mt-2">
        <span className="inline-flex items-center rounded-full bg-primary-light px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[color:var(--primary-hover)]">
          {resource.subject}
        </span>
      </div>

      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
        {resource.description}
      </p>

      <div className="mt-auto pt-3">
        <div className="flex items-center gap-2 border-t border-border-subtle pt-3">
          <UserAvatar name={resource.uploadedBy} size={26} />
          <div className="min-w-0 flex-1 text-[12px] leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-semibold text-foreground">{resource.uploadedBy}</span>
              {resource.source === "student" ? (
                <span className="shrink-0 rounded-full bg-primary-light px-1.5 py-0.5 text-[9px] font-bold uppercase text-[color:var(--primary-hover)]">
                  Student
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-700">
                  Professor
                </span>
              )}
            </div>
            <div className="text-muted-foreground">
              {resource.source === "professor" && resource.department
                ? `${resource.department} · ${resource.date}`
                : resource.date}
            </div>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-card py-1.5 text-[12px] font-semibold text-foreground transition-colors hover:bg-surface">
            <Download size={14} strokeWidth={1.75} /> Download
          </button>
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-card py-1.5 text-[12px] font-semibold text-foreground transition-colors hover:bg-surface">
            <Eye size={14} strokeWidth={1.75} /> Preview
          </button>
        </div>
      </div>
    </motion.div>
  );
}
