import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Upload, Check, X, FileText, Calendar as CalendarIcon, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { attendanceSubjects, type AttendanceSubject } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/attendance")({
  component: AttendancePage,
});

type TodayEntry = { subjectId: string; status: "present" | "absent" };

function AttendancePage() {
  const [subjects, setSubjects] = useState<AttendanceSubject[]>(attendanceSubjects);
  const [timetableFile, setTimetableFile] = useState<string | null>(null);
  const [academicFile, setAcademicFile] = useState<string | null>(null);
  // Today's classes — default present
  const [today, setToday] = useState<TodayEntry[]>(
    attendanceSubjects.slice(0, 4).map((s) => ({ subjectId: s.id, status: "present" })),
  );

  const totals = useMemo(() => {
    const total = subjects.reduce((s, x) => s + x.total, 0);
    const attended = subjects.reduce((s, x) => s + x.attended, 0);
    const pct = total ? (attended / total) * 100 : 0;
    return { total, attended, pct };
  }, [subjects]);

  const setStatus = (subjectId: string, status: "present" | "absent") => {
    setToday((prev) => prev.map((t) => (t.subjectId === subjectId ? { ...t, status } : t)));
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjectId) return s;
        const cur = today.find((t) => t.subjectId === subjectId);
        if (cur?.status === status) return s;
        // Recompute: undo old, apply new — but keep simple: update attended delta
        let attended = s.attended;
        if (cur?.status === "present" && status === "absent") attended -= 1;
        if (cur?.status === "absent" && status === "present") attended += 1;
        return { ...s, attended: Math.max(0, Math.min(s.total, attended)) };
      }),
    );
  };

  const removeFromToday = (subjectId: string) => {
    setToday((prev) => prev.filter((t) => t.subjectId !== subjectId));
  };

  const addToToday = (subjectId: string) => {
    if (today.find((t) => t.subjectId === subjectId)) return;
    setToday((prev) => [...prev, { subjectId, status: "present" }]);
    setSubjects((prev) => prev.map((s) => s.id === subjectId ? { ...s, total: s.total + 1, attended: s.attended + 1 } : s));
  };

  const ringColor = (pct: number) =>
    pct >= 85 ? "text-emerald-500" : pct >= 75 ? "text-primary" : pct >= 65 ? "text-amber-500" : "text-rose-500";

  return (
    <div className="space-y-6">
      <PageHeader title="Attendance" subtitle="Upload your timetable, mark absences, and track your % live." />

      {/* Top: % + Uploads */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[280px_1fr]">
        {/* Big circular % */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6">
          <div className="relative h-40 w-40">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" strokeWidth="10" className="fill-none stroke-surface" />
              <motion.circle
                cx="60" cy="60" r="52" strokeWidth="10" strokeLinecap="round"
                className={cn("fill-none stroke-current", ringColor(totals.pct))}
                strokeDasharray={`${(totals.pct / 100) * 327} 327`}
                initial={{ strokeDasharray: "0 327" }}
                animate={{ strokeDasharray: `${(totals.pct / 100) * 327} 327` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-display text-[34px] leading-none text-foreground">{totals.pct.toFixed(1)}%</div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">Overall</div>
            </div>
          </div>
          <div className="mt-3 text-center text-[12px] text-muted-foreground">
            {totals.attended} attended of {totals.total} classes
          </div>
          <div className="mt-2 font-mono text-[11px] text-muted-foreground">
            attendance = (attended / total) × 100
          </div>
        </div>

        {/* Uploads */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <UploadCard
            label="Class Timetable"
            description="Upload your weekly class schedule (PDF / image)."
            icon={CalendarIcon}
            file={timetableFile}
            onChange={setTimetableFile}
          />
          <UploadCard
            label="Academic Calendar"
            description="So we can auto-mark holidays as leisure."
            icon={FileText}
            file={academicFile}
            onChange={setAcademicFile}
          />
        </div>
      </div>

      {/* Today's classes */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-sans text-[17px] font-semibold text-foreground">Today's classes</h2>
            <p className="text-[12px] text-muted-foreground">Default is Present. Tap a class if you missed it.</p>
          </div>
          <span className="rounded-full bg-primary-light px-3 py-1 text-[12px] font-semibold text-primary">
            {today.filter((t) => t.status === "present").length}/{today.length} present
          </span>
        </div>
        <div className="divide-y divide-border-subtle">
          {today.length === 0 && (
            <div className="py-6 text-center text-[13px] text-muted-foreground">No classes added for today.</div>
          )}
          {today.map((t) => {
            const subj = subjects.find((s) => s.id === t.subjectId)!;
            return (
              <div key={t.subjectId} className="flex items-center justify-between py-3">
                <div>
                  <div className="font-sans text-[14px] font-semibold text-foreground">{subj.name}</div>
                  <div className="text-[12px] text-muted-foreground">{subj.code}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setStatus(t.subjectId, "present")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all",
                      t.status === "present"
                        ? "bg-emerald-500 text-white shadow-sm"
                        : "border border-border bg-card text-muted-foreground hover:bg-surface",
                    )}
                  >
                    <Check size={13}/> Present
                  </button>
                  <button
                    onClick={() => setStatus(t.subjectId, "absent")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all",
                      t.status === "absent"
                        ? "bg-rose-500 text-white shadow-sm"
                        : "border border-border bg-card text-muted-foreground hover:bg-surface",
                    )}
                  >
                    <X size={13}/> Absent
                  </button>
                  <button onClick={() => removeFromToday(t.subjectId)} className="ml-1 text-muted-foreground hover:text-rose-500">
                    <Trash2 size={14}/>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add quick */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
          {subjects.filter((s) => !today.find((t) => t.subjectId === s.id)).map((s) => (
            <button
              key={s.id}
              onClick={() => addToToday(s.id)}
              className="inline-flex items-center gap-1 rounded-full border border-dashed border-border bg-card px-3 py-1.5 text-[12px] font-semibold text-muted-foreground hover:border-primary hover:bg-primary-light hover:text-primary"
            >
              <Plus size={12}/> {s.code}
            </button>
          ))}
        </div>
      </section>

      {/* Subjects table */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="border-b border-border-subtle p-5">
          <h2 className="font-sans text-[17px] font-semibold text-foreground">Subject-wise attendance</h2>
          <p className="text-[12px] text-muted-foreground">Live values calculated as attended ÷ total × 100.</p>
        </div>
        <div className="divide-y divide-border-subtle">
          {subjects.map((s) => {
            const pct = s.total ? (s.attended / s.total) * 100 : 0;
            return (
              <div key={s.id} className="grid grid-cols-[1fr_auto] items-center gap-4 p-5 md:grid-cols-[1.4fr_1fr_auto]">
                <div>
                  <div className="font-sans text-[14px] font-semibold text-foreground">{s.name}</div>
                  <div className="text-[12px] text-muted-foreground">{s.code} · {s.attended}/{s.total} classes</div>
                </div>
                <div className="hidden md:block">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                    <motion.div
                      className={cn("h-full rounded-full", pct >= 75 ? "bg-emerald-500" : pct >= 65 ? "bg-amber-500" : "bg-rose-500")}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
                <div className={cn("text-right font-mono text-[15px] font-bold", pct >= 75 ? "text-emerald-600" : pct >= 65 ? "text-amber-600" : "text-rose-600")}>
                  {pct.toFixed(1)}%
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function UploadCard({
  label, description, icon: Icon, file, onChange,
}: {
  label: string; description: string; icon: typeof Upload; file: string | null; onChange: (f: string | null) => void;
}) {
  return (
    <label className={cn(
      "flex cursor-pointer flex-col rounded-xl border-2 border-dashed p-4 transition-colors",
      file ? "border-emerald-300 bg-emerald-50/40" : "border-border bg-off-white hover:border-primary hover:bg-primary-light/40",
    )}>
      <div className="flex items-center gap-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", file ? "bg-emerald-500 text-white" : "bg-primary-light text-primary")}>
          {file ? <Check size={18}/> : <Icon size={18}/>}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-sans text-[14px] font-semibold text-foreground">{label}</div>
          <div className="truncate text-[12px] text-muted-foreground">{file || description}</div>
        </div>
      </div>
      <div className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-[12px] font-semibold text-primary">
        <Upload size={13}/> {file ? "Replace file" : "Upload file"}
      </div>
      <input
        type="file"
        accept=".pdf,image/*"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onChange(f.name);
        }}
      />
    </label>
  );
}
