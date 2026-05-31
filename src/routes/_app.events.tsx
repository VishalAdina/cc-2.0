import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Calendar,
  MapPin,
  Target,
  Sparkles,
  Flame,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/events")({
  component: EventsPage,
});

type Status = "upcoming" | "ongoing" | "completed";
type Event = {
  id: string;
  status: Status;
  title: string;
  desc: string;
  date: string;
  day: string;
  mon: string;
  venue: string;
  tags: string[];
  img: string;
  skills?: string[];
  isCultural?: boolean;
};

const EVENTS: Event[] = [
  {
    id: "prajwalan", status: "upcoming",
    title: "Prajwalan 2K26 Hackathon",
    desc: "The ultimate 24-hour hackathon experience at SRKR. Solve cutting-edge real-world problems, build innovative solutions and compete for massive prizes with top engineering minds.",
    date: "Mar 15, 2026", day: "15", mon: "MAR",
    venue: "Main Auditorium, SRKR Engineering College",
    tags: ["Hackathon", "Coding", "Competition"],
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80",
    skills: ["Problem Solving", "Coding", "Teamwork", "Git"],
  },
  {
    id: "udbhav", status: "upcoming",
    title: "Udbhav 2K26 National Hackathon",
    desc: "National-level hackathon bringing together the brightest minds from colleges across India. Tackle industry challenges, win recognition and connect with top recruiters.",
    date: "Apr 5, 2026", day: "05", mon: "APR",
    venue: "CS Block, SRKR Engineering College",
    tags: ["National", "Hackathon", "Innovation"],
    img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900&q=80",
    skills: ["Full Stack", "React", "Node.js", "API Design"],
  },
  {
    id: "bootcamp", status: "upcoming",
    title: "Amaravati Quantum Valley Bootcamp 3",
    desc: "3-day intensive bootcamp on quantum computing, advanced algorithms and emerging technologies hosted in Amaravati, featuring expert trainers from research institutions.",
    date: "Apr 20, 2026", day: "20", mon: "APR",
    venue: "Amaravati Technology Hub, Andhra Pradesh",
    tags: ["Bootcamp", "Quantum", "Workshop"],
    img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=900&q=80",
    skills: ["Python", "Quantum Computing", "Linear Algebra", "Research"],
  },
  {
    id: "prakriti", status: "upcoming",
    title: "Prakriti Quest Smart Farming Expo",
    desc: "Smart Farming & Agri-Tech Prototype Expo showcasing student innovations in precision agriculture, IoT farming solutions, drone technology and sustainable agriculture systems.",
    date: "May 3, 2026", day: "03", mon: "MAY",
    venue: "Engineering Exhibition Hall, SRKR",
    tags: ["AgriTech", "Innovation", "Expo"],
    img: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=80",
    skills: ["IoT", "Sensors", "Data Analysis", "Sustainability"],
  },
  {
    id: "samagra-energy", status: "ongoing",
    title: "Samagra 2026 Renewable Energy Expo",
    desc: "Samagra 2026 brings together students, researchers and industry experts for an immersive Renewable Energy Expo. Present your energy solutions and learn from sustainability pioneers.",
    date: "Mar 5–8, 2026", day: "05", mon: "MAR",
    venue: "SRKR Campus, Main Hall",
    tags: ["Energy", "Sustainability", "Expo"],
    img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&q=80",
    skills: ["Renewable Energy", "Presentation", "Research", "Teamwork"],
  },
  {
    id: "samagra-ai", status: "ongoing",
    title: "Samagra TechVortex AI Presentations",
    desc: "AI research paper and project presentations at TechVortex 2026. Present your AI/ML research to a panel of expert judges and compete for the Best AI Innovation Award.",
    date: "Mar 6, 2026", day: "06", mon: "MAR",
    venue: "Seminar Hall, Block B, SRKR",
    tags: ["AI", "Machine Learning", "Research"],
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80",
    skills: ["Machine Learning", "Deep Learning", "Python", "Public Speaking"],
  },
  {
    id: "droneworkshop", status: "completed",
    title: "Five Days Drone Tech Workshop",
    desc: "A 5-day intensive hands-on Drone Technology Workshop covering UAV design, flight mechanics, programming and real-world applications in surveillance and agriculture.",
    date: "Feb 10–14, 2026", day: "10", mon: "FEB",
    venue: "CS Lab C & Open Field, SRKR",
    tags: ["Drone", "Workshop", "Aerospace"],
    img: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=900&q=80",
  },
  {
    id: "sankranthi", status: "completed",
    title: "Sankranthi Sambaraalu Cultural Fest",
    desc: "Grand Sankranthi cultural celebration at SRKR with traditional folk dances, music performances, art exhibitions, kite flying, rangoli competitions and food festival.",
    date: "Jan 14, 2026", day: "14", mon: "JAN",
    venue: "SRKR College Grounds",
    tags: ["Cultural", "Festival", "Celebration"],
    img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=900&q=80",
    isCultural: true,
  },
  {
    id: "stgot", status: "completed",
    title: "St.GOT ft Smita Music Event",
    desc: "An electrifying live music concert featuring the incredible Smita. An evening of soulful melodies, energetic performances and pure musical bliss for all students.",
    date: "Jan 26, 2026", day: "26", mon: "JAN",
    venue: "SRKR Open Air Theatre",
    tags: ["Music", "Concert", "Cultural"],
    img: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&q=80",
    isCultural: true,
  },
  {
    id: "edufair", status: "completed",
    title: "SRKR International Education Fair",
    desc: "The International Education Fair brought together 50+ universities and institutions from 15+ countries. Students explored global study opportunities, scholarships and internship programs.",
    date: "Dec 20, 2025", day: "20", mon: "DEC",
    venue: "Conference Hall, SRKR Engineering College",
    tags: ["Education", "International", "Career"],
    img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900&q=80",
  },
];

const FILTERS = [
  { key: "all", label: "All Events", icon: Sparkles },
  { key: "upcoming", label: "Upcoming", icon: Sparkles },
  { key: "ongoing", label: "Ongoing", icon: Flame },
  { key: "completed", label: "Completed", icon: CheckCircle2 },
] as const;

function EventsPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");

  const matches = (e: Event) => {
    const t = q.toLowerCase();
    if (!t) return true;
    return (
      e.title.toLowerCase().includes(t) ||
      e.desc.toLowerCase().includes(t) ||
      e.tags.some((x) => x.toLowerCase().includes(t))
    );
  };

  const groups = useMemo(() => {
    const data = EVENTS.filter(matches);
    return {
      upcoming: data.filter((e) => e.status === "upcoming"),
      ongoing: data.filter((e) => e.status === "ongoing"),
      completed: data.filter((e) => e.status === "completed"),
    };
  }, [q]);

  const counts = {
    total: EVENTS.length,
    upcoming: EVENTS.filter((e) => e.status === "upcoming").length,
    ongoing: EVENTS.filter((e) => e.status === "ongoing").length,
    completed: EVENTS.filter((e) => e.status === "completed").length,
  };

  const showUp = filter === "all" || filter === "upcoming";
  const showOn = filter === "all" || filter === "ongoing";
  const showCo = filter === "all" || filter === "completed";

  const totalShown =
    (showUp ? groups.upcoming.length : 0) +
    (showOn ? groups.ongoing.length : 0) +
    (showCo ? groups.completed.length : 0);

  return (
    <div className="space-y-10">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card">
        <div className="absolute inset-0 bg-mesh-light opacity-70" />
        <div className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl animate-hero-glow" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[var(--accent-violet)]/20 blur-3xl animate-hero-glow" />

        <div className="relative px-6 py-14 text-center md:px-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
          >
            <Calendar size={12} /> SRKR Campus Events 2025–26
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            className="mt-5 font-display text-[44px] leading-[1.05] tracking-tight text-foreground md:text-[64px]"
          >
            Campus <span className="text-gradient-cool">Events Hub</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-[16px]"
          >
            Explore hackathons, workshops, cultural fests and national-level competitions
            happening at SRKR Engineering College.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
            className="relative mx-auto mt-8 max-w-xl"
          >
            <Search className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search events, hackathons, workshops…"
              className="w-full rounded-2xl border border-border bg-card/80 py-4 pl-12 pr-5 text-[14px] text-foreground shadow-soft outline-none ring-0 backdrop-blur transition-all placeholder:text-muted-foreground/70 focus:border-primary/50 focus:shadow-search"
            />
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}
            className="mt-5 flex flex-wrap justify-center gap-2"
          >
            {FILTERS.map((f) => {
              const Icon = f.icon;
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12px] font-semibold transition-all",
                    active
                      ? "border-transparent bg-gradient-cool text-white shadow-search"
                      : "border-border bg-card/70 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  <Icon size={13} strokeWidth={2.2} />
                  {f.label}
                </button>
              );
            })}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-border/60 pt-8 md:flex md:justify-center md:gap-14"
          >
            <Stat n={counts.total} label="Total Events" />
            <Stat n={counts.upcoming} label="Upcoming" />
            <Stat n={counts.ongoing} label="Ongoing" />
            <Stat n={counts.completed} label="Completed" />
          </motion.div>
        </div>
      </section>

      {/* SECTIONS */}
      {showUp && groups.upcoming.length > 0 && (
        <CategorySection
          icon={<Sparkles size={18} className="text-primary" />}
          label="Upcoming Events"
          count={groups.upcoming.length}
        >
          {groups.upcoming.map((e, i) => <EventCard key={e.id} ev={e} idx={i} />)}
        </CategorySection>
      )}

      {showOn && groups.ongoing.length > 0 && (
        <CategorySection
          icon={<Flame size={18} className="text-[var(--accent-pink)]" />}
          label="Ongoing / Live Events"
          count={groups.ongoing.length}
        >
          {groups.ongoing.map((e, i) => <EventCard key={e.id} ev={e} idx={i} />)}
        </CategorySection>
      )}

      {showCo && groups.completed.length > 0 && (
        <CategorySection
          icon={<CheckCircle2 size={18} className="text-[var(--success)]" />}
          label="Completed Events"
          count={groups.completed.length}
        >
          {groups.completed.map((e, i) => <EventCard key={e.id} ev={e} idx={i} />)}
        </CategorySection>
      )}

      {totalShown === 0 && (
        <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-20 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-light text-primary">
            <Search size={22} />
          </div>
          <h3 className="mt-4 font-display text-2xl text-foreground">No events found</h3>
          <p className="mt-1 text-[14px] text-muted-foreground">Try a different search term or filter.</p>
        </div>
      )}
    </div>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-[32px] leading-none text-gradient-cool">{n}</div>
      <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</div>
    </div>
  );
}

function CategorySection({
  icon, label, count, children,
}: { icon: React.ReactNode; label: string; count: number; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-6 flex items-center gap-4">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="font-display text-[24px] leading-none tracking-tight text-foreground">{label}</h2>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        <span className="rounded-full border border-border bg-card px-3 py-1 text-[12px] font-semibold text-muted-foreground">
          {count} {count === 1 ? "event" : "events"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {children}
      </div>
    </section>
  );
}

const STATUS_BADGE: Record<Status, { txt: string; cls: string }> = {
  upcoming: { txt: "Upcoming", cls: "bg-primary text-primary-foreground" },
  ongoing: { txt: "Live Now", cls: "bg-[var(--accent-pink)] text-white" },
  completed: { txt: "Completed", cls: "bg-foreground/75 text-background" },
};

function EventCard({ ev, idx }: { ev: Event; idx: number }) {
  const isCompleted = ev.status === "completed";
  const s = STATUS_BADGE[ev.status];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.34, 1, 0.64, 1] }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-card-hover gradient-border"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={ev.img}
          alt={ev.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
            (e.currentTarget.parentElement as HTMLDivElement).style.background =
              "var(--gradient-cool)";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        <span
          className={cn(
            "absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] shadow-soft backdrop-blur",
            s.cls,
          )}
        >
          {s.txt}
        </span>

        <div className="absolute bottom-3.5 right-3.5 rounded-xl border border-white/20 bg-black/55 px-3 py-1.5 text-center backdrop-blur">
          <div className="font-display text-[20px] leading-none text-white">{ev.day}</div>
          <div className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-white/75">{ev.mon}</div>
        </div>
      </div>

      {/* Body */}
      <div className="relative p-5">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {ev.tags.map((t) => (
            <span
              key={t}
              className={cn(
                "rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                ev.isCultural
                  ? "border-[var(--accent-pink)]/25 bg-[var(--accent-pink)]/10 text-[var(--accent-pink)]"
                  : "border-primary/20 bg-primary/8 text-primary",
              )}
            >
              {t}
            </span>
          ))}
        </div>

        <h3 className="font-display text-[20px] leading-tight tracking-tight text-foreground">
          {ev.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          {ev.desc}
        </p>

        <div className="mt-4 space-y-1.5">
          <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <Calendar size={13} className="text-primary" /> {ev.date}
          </div>
          <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <MapPin size={13} className="text-primary" /> {ev.venue}
          </div>
        </div>

        {ev.skills && ev.skills.length > 0 && (
          <div className="mt-4">
            <div className="mb-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">
              <Target size={11} /> Skills Required
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ev.skills.map((sk) => (
                <span
                  key={sk}
                  className="rounded-full border border-primary/20 bg-primary-light px-2.5 py-0.5 text-[10.5px] font-semibold text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/15"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-border-subtle pt-4">
          {isCompleted ? (
            <span className="inline-flex items-center rounded-xl bg-surface px-4 py-2 text-[12px] font-semibold text-muted-foreground">
              Event Concluded
            </span>
          ) : (
            <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-cool px-4 py-2 text-[12px] font-bold text-white shadow-search transition-transform hover:-translate-y-0.5">
              Register Now <ArrowRight size={13} />
            </button>
          )}
          <button className="inline-flex items-center gap-1 text-[12px] font-semibold text-muted-foreground transition-colors hover:text-primary">
            View Details <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
