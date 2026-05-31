import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Navigation, Footprints, Building2, FlaskConical, BookOpen, Utensils, Bed, Trophy, Presentation } from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { campusPlaces, type CampusPlace } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/campus-map")({
  component: CampusMapPage,
});

const TYPES = ["All", "Block", "Lab", "Hall", "Library", "Food", "Hostel", "Sports"] as const;
const typeIcon: Record<CampusPlace["type"], typeof Building2> = {
  Block: Building2,
  Lab: FlaskConical,
  Hall: Presentation,
  Library: BookOpen,
  Food: Utensils,
  Hostel: Bed,
  Sports: Trophy,
};
const typeColor: Record<CampusPlace["type"], string> = {
  Block: "bg-primary-light text-primary",
  Lab: "bg-violet-50 text-violet-700",
  Hall: "bg-amber-50 text-amber-700",
  Library: "bg-emerald-50 text-emerald-700",
  Food: "bg-rose-50 text-rose-700",
  Hostel: "bg-sky-50 text-sky-700",
  Sports: "bg-orange-50 text-orange-700",
};

// Approx grid positions (% of map area) for visual map
const positions: Record<string, { x: number; y: number }> = {
  p1: { x: 30, y: 50 }, p2: { x: 45, y: 45 }, p3: { x: 50, y: 60 },
  p4: { x: 32, y: 42 }, p5: { x: 28, y: 38 }, p6: { x: 70, y: 75 },
  p7: { x: 58, y: 55 }, p8: { x: 75, y: 25 }, p9: { x: 80, y: 80 }, p10: { x: 47, y: 38 },
};

function CampusMapPage() {
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState<string>("p1");

  const filtered = useMemo(
    () => campusPlaces.filter(
      (p) =>
        (type === "All" || p.type === type) &&
        (p.name.toLowerCase().includes(q.toLowerCase()) || p.code.toLowerCase().includes(q.toLowerCase())),
    ),
    [type, q],
  );

  const selected = campusPlaces.find((p) => p.id === selectedId)!;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campus Map"
        subtitle="Lost on campus? Search any building, lab, or hall and get walking directions from the main gate."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_360px]">
        {/* Map area */}
        <div className="space-y-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex h-10 w-full items-center gap-2 rounded-full border border-border bg-card px-4 md:w-80">
              <Search size={16} className="text-muted-foreground"/>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search buildings, labs, halls..."
                className="flex-1 bg-transparent text-[13px] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={cn(
                    "rounded-full px-3 py-1 text-[11px] font-semibold transition-colors",
                    type === t
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:bg-surface hover:text-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Stylized map */}
          <div className="relative h-[460px] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-emerald-50/60 via-primary-light/30 to-amber-50/40">
            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            {/* Walking paths */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 50 95 L 50 60 L 30 50 L 32 42 L 28 38" stroke="rgba(66,133,244,0.35)" strokeWidth="0.5" strokeDasharray="1 1" fill="none"/>
              <path d="M 50 60 L 58 55 L 70 75 L 80 80" stroke="rgba(66,133,244,0.35)" strokeWidth="0.5" strokeDasharray="1 1" fill="none"/>
              <path d="M 50 60 L 45 45 L 47 38" stroke="rgba(66,133,244,0.35)" strokeWidth="0.5" strokeDasharray="1 1" fill="none"/>
              <path d="M 50 95 L 75 25" stroke="rgba(66,133,244,0.2)" strokeWidth="0.4" strokeDasharray="0.6 1" fill="none"/>
            </svg>
            {/* Main gate marker */}
            <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "2%" }}>
              <div className="rounded-full bg-foreground px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-background shadow-md">Main Gate</div>
            </div>

            {/* Pins */}
            {filtered.map((p) => {
              const pos = positions[p.id] ?? { x: 50, y: 50 };
              const isSel = p.id === selectedId;
              const Icon = typeIcon[p.type];
              return (
                <motion.button
                  key={p.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.15 }}
                  onClick={() => setSelectedId(p.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                >
                  <div className={cn(
                    "flex flex-col items-center gap-1",
                  )}>
                    <div className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-md transition-all",
                      isSel ? "border-primary bg-primary text-primary-foreground scale-110" : "border-card bg-card text-foreground",
                    )}>
                      <Icon size={15}/>
                    </div>
                    {isSel && (
                      <div className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background shadow-sm">
                        {p.code}
                      </div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Side panel: list + selected details */}
        <div className="space-y-4">
          {/* Selected details */}
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-start gap-3">
              <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", typeColor[selected.type])}>
                {(() => { const I = typeIcon[selected.type]; return <I size={20}/>; })()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-sans text-[15px] font-semibold text-foreground">{selected.name}</div>
                <div className="text-[12px] text-muted-foreground">
                  {selected.type} · {selected.code}{selected.floor ? ` · ${selected.floor}` : ""}
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-[13px]">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-muted-foreground"/>
                <span className="text-muted-foreground"><span className="font-semibold text-foreground">Landmark:</span> {selected.landmark}</span>
              </div>
              <div className="flex items-start gap-2">
                <Navigation size={14} className="mt-0.5 shrink-0 text-primary"/>
                <span className="leading-relaxed text-foreground">{selected.directions}</span>
              </div>
              <div className="flex items-center gap-2">
                <Footprints size={14} className="text-muted-foreground"/>
                <span className="text-muted-foreground">~{selected.walkMins} min walk from main gate</span>
              </div>
            </div>
            <button className="mt-4 w-full rounded-full bg-primary py-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">
              Start walking directions
            </button>
          </motion.div>

          {/* List */}
          <div className="rounded-2xl border border-border bg-card">
            <div className="border-b border-border-subtle px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-muted-foreground">
              {filtered.length} places
            </div>
            <ul className="max-h-[300px] divide-y divide-border-subtle overflow-y-auto">
              {filtered.map((p) => {
                const Icon = typeIcon[p.type];
                return (
                  <li key={p.id}>
                    <button
                      onClick={() => setSelectedId(p.id)}
                      className={cn(
                        "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface",
                        p.id === selectedId && "bg-primary-light/50",
                      )}
                    >
                      <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", typeColor[p.type])}>
                        <Icon size={14}/>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-sans text-[13px] font-semibold text-foreground">{p.name}</div>
                        <div className="truncate text-[11px] text-muted-foreground">{p.landmark}</div>
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground">{p.walkMins}m</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
