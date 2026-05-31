import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Rocket,
  Users,
  Calendar,
  BookOpen,
  Sparkles,
  TrendingUp,
  Inbox,
  Eye,
  CheckCircle2,
  Plus,
  Bell,
} from "lucide-react";
import { MetricCard } from "@/components/cc/MetricCard";
import { StatusBadge } from "@/components/cc/StatusBadge";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { SkillChip } from "@/components/cc/SkillChip";
import {
  currentUser,
  trendingTopics,
  suggestedConnections,
  leaderboard,
  opportunities,
  events,
} from "@/lib/mockData";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_app/home")({
  component: HomePage,
});

function CyclingMessage() {
  const lines = [
    "3 new opportunities match your skills today.",
    "Your TeamUP request has 2 new responses.",
    "A bootcamp on React starts this Friday.",
  ];
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  useEffect(() => {
    setText("");
    const target = lines[i];
    let j = 0;
    const typer = setInterval(() => {
      j++;
      setText(target.slice(0, j));
      if (j >= target.length) clearInterval(typer);
    }, 30);
    const next = setTimeout(() => setI((p) => (p + 1) % lines.length), 4500);
    return () => { clearInterval(typer); clearTimeout(next); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  return <span className="font-mono text-[14px] text-primary">{text}<span className="ml-0.5 inline-block h-[1em] w-[2px] -translate-y-[2px] animate-pulse bg-primary align-middle"/></span>;
}

function NodeIllustration() {
  // Subtle SVG of connected nodes
  const nodes = [
    { x: 20, y: 30 }, { x: 70, y: 20 }, { x: 130, y: 50 }, { x: 50, y: 80 },
    { x: 100, y: 100 }, { x: 160, y: 90 }, { x: 30, y: 130 }, { x: 110, y: 150 },
  ];
  const lines = [[0,1],[1,2],[0,3],[3,4],[2,5],[4,5],[3,6],[4,7],[6,7]];
  return (
    <svg viewBox="0 0 200 180" className="h-full w-full">
      {lines.map(([a,b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="#4285F4" strokeWidth="1" strokeOpacity="0.3"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: i * 0.05 }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i} cx={n.x} cy={n.y} r="4" fill="#4285F4"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 220 }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={`pulse-${i}`} cx={n.x} cy={n.y} r="4" fill="#4285F4"
          animate={{ r: [4, 12, 4], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </svg>
  );
}

function HomePage() {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-xl border border-border bg-card"
      >
        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-[1fr_220px] md:p-8">
          <div className="min-w-0">
            <h1 className="font-display text-[28px] leading-tight text-foreground md:text-[32px]">
              Good morning, {currentUser.name.split(" ")[0]} 👋
            </h1>
            <div className="mt-1 text-[13px] text-muted-foreground">
              {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
            </div>
            <div className="mt-4 h-6"><CyclingMessage /></div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/opportunities" className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">
                Explore Opportunities
              </Link>
              <button className="inline-flex h-10 items-center rounded-full border border-border bg-card px-4 text-[13px] font-semibold text-foreground hover:bg-surface">
                Post a TeamUP
              </button>
            </div>
          </div>
          <div className="hidden h-[180px] md:block"><NodeIllustration /></div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial="hidden" animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        className="grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {[
          { label: "Active Applications", value: 3, icon: Inbox, tone: "blue" as const },
          { label: "TeamUP Responses", value: 7, icon: Users, tone: "green" as const },
          { label: "Upcoming Events", value: 4, icon: Calendar, tone: "amber" as const },
          { label: "Profile Views", value: 340, icon: Eye, trend: "↑ 12% this week", tone: "violet" as const },
        ].map((m) => (
          <motion.div key={m.label} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
            <MetricCard {...m} />
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-3 font-sans text-[16px] font-semibold text-foreground">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            { icon: Rocket, title: "Post an Opportunity", desc: "Share a hackathon, freelance gig, or startup idea", to: "/opportunities" },
            { icon: Users, title: "Find a Teammate", desc: "Post a TeamUP and find your perfect collaborator", to: "/community" },
            { icon: Calendar, title: "Join an Event", desc: "Browse upcoming workshops, bootcamps, and events", to: "/events" },
            { icon: BookOpen, title: "Upload Notes", desc: "Contribute to the campus resource library", to: "/library" },
          ].map((a) => (
            <Link
              key={a.title} to={a.to}
              className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-light text-primary">
                <a.icon size={20} strokeWidth={1.75} />
              </div>
              <h3 className="font-sans text-[15px] font-semibold text-foreground">{a.title}</h3>
              <p className="mt-1 text-[13px] text-muted-foreground">{a.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* My Activity */}
      <section>
        <h2 className="mb-3 font-sans text-[16px] font-semibold text-foreground">My Activity</h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <ActivityCard title="My TeamUPs" items={[
            { primary: "ML Hackathon Team", secondary: "Looking for: ML/Backend", badge: "2 responses", status: "open" as const },
            { primary: "SaaS Side Project", secondary: "Looking for: Designer", badge: "5 responses", status: "filled" as const },
          ]} />
          <ActivityCard title="Applications" items={[
            { primary: "Freelance React Dev", secondary: "Priya M. · Sep 20", status: "shortlisted" as const },
            { primary: "ML Hackathon", secondary: "Google DSC · Sep 18", status: "applied" as const },
            { primary: "Startup Co-founder", secondary: "Ravi T. · Sep 12", status: "rejected" as const },
          ]} />
          <UpcomingCard />
        </div>
      </section>

      {/* Campus Pulse */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 font-sans text-[16px] font-semibold text-foreground">
          Campus Pulse
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-primary"/> Live
          </span>
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <PulseCard color="bg-primary" label="Top Opportunity" title="ML Hackathon by Google" sub="Deadline · Oct 18" cta="Apply" />
          <PulseCard color="bg-emerald-500" label="Next Event" title="React Bootcamp" sub="This Friday · 4PM" cta="Register" />
          <PulseCard color="bg-amber-500" label="Most Active Club" title="Google DSC SRKR" sub="240 members" cta="Join" />
          <PulseCard color="bg-violet-500" label="Peer Spotlight" title="Sneha Reddy" sub="Won Smart India Hackathon" cta="Connect" />
        </div>
      </section>

      {/* Recommended */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 font-sans text-[16px] font-semibold text-foreground">
          <Sparkles size={16} className="text-primary" strokeWidth={1.75}/>
          Recommended for You
        </h2>
        <div className="no-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-2">
          {opportunities.slice(0, 5).map((o) => (
            <div key={o.id} className="w-[240px] shrink-0 rounded-xl border border-border bg-card p-4">
              <span className="rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-bold uppercase text-primary">{o.category}</span>
              <h3 className="mt-2 line-clamp-2 font-sans text-[14px] font-semibold text-foreground">{o.title}</h3>
              <p className="mt-1 line-clamp-2 text-[12px] text-muted-foreground">{o.description}</p>
              <div className="mt-2 flex flex-wrap gap-1">{o.skills.slice(0, 2).map((s) => <SkillChip key={s} label={s} />)}</div>
              <button className="mt-3 w-full rounded-full bg-primary py-1.5 text-[12px] font-semibold text-primary-foreground hover:bg-primary-hover">View</button>
            </div>
          ))}
        </div>
      </section>

      {/* Right-rail-ish content shown inline */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center gap-2 font-sans text-[14px] font-semibold text-foreground"><TrendingUp size={16} className="text-primary"/>Trending Topics</div>
          <div className="flex flex-wrap gap-2">{trendingTopics.map((t) => <SkillChip key={t} label={t}/>)}</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 font-sans text-[14px] font-semibold text-foreground">Suggested Connections</div>
          <ul className="space-y-3">
            {suggestedConnections.map((p) => (
              <li key={p.name} className="flex items-center gap-3">
                <UserAvatar name={p.name} size={36} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold text-foreground">{p.name}</div>
                  <div className="truncate text-[12px] text-muted-foreground">{p.branch}</div>
                </div>
                <button className="rounded-full bg-primary px-3 py-1 text-[12px] font-semibold text-primary-foreground hover:bg-primary-hover">Connect</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 font-sans text-[14px] font-semibold text-foreground">Leaderboard · Top 3</div>
          <ul className="space-y-3">
            {leaderboard.map((l) => (
              <li key={l.rank} className="flex items-center gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-light font-mono text-[11px] font-bold text-primary">#{l.rank}</span>
                <UserAvatar name={l.name} size={32} />
                <div className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">{l.name}</div>
                <span className="font-mono text-[12px] font-bold text-foreground">{l.xp} XP</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ActivityCard({ title, items }: { title: string; items: Array<{ primary: string; secondary: string; badge?: string; status: "open" | "filled" | "applied" | "shortlisted" | "rejected" }> }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="mb-3 font-sans text-[14px] font-semibold text-foreground">{title}</h3>
      <ul className="divide-y divide-border-subtle">
        {items.map((it, i) => (
          <li key={i} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold text-foreground">{it.primary}</div>
              <div className="truncate text-[12px] text-muted-foreground">{it.secondary}</div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {it.badge && <span className="rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-bold text-primary">{it.badge}</span>}
              <StatusBadge status={it.status} />
            </div>
          </li>
        ))}
      </ul>
      <button className="mt-3 text-[12px] font-semibold text-primary hover:underline">View all →</button>
    </div>
  );
}

function UpcomingCard() {
  const colorMap = { Workshop: "bg-amber-500", Hackathon: "bg-primary", Cultural: "bg-emerald-500", Webinar: "bg-violet-500", Sports: "bg-rose-500" };
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="mb-3 font-sans text-[14px] font-semibold text-foreground">Upcoming</h3>
      <ul className="space-y-3">
        {events.slice(0, 3).map((e) => (
          <li key={e.id} className="flex items-start gap-3">
            <span className={`mt-1 block h-full w-[3px] shrink-0 rounded ${colorMap[e.category]}`} style={{ minHeight: 30 }}/>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{e.title}</div>
              <div className="truncate text-[12px] text-muted-foreground">{e.date} · {e.organizer}</div>
            </div>
            <button className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:bg-surface hover:text-foreground" title="Add to Calendar">
              <Plus size={14}/>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PulseCard({ color, label, title, sub, cta }: { color: string; label: string; title: string; sub: string; cta: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className={`h-[3px] ${color}`} />
      <div className="p-4">
        <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</div>
        <h4 className="mt-1.5 line-clamp-1 font-sans text-[15px] font-semibold text-foreground">{title}</h4>
        <p className="mt-0.5 line-clamp-1 text-[12px] text-muted-foreground">{sub}</p>
        <button className="mt-3 w-full rounded-full bg-primary py-1.5 text-[12px] font-semibold text-primary-foreground hover:bg-primary-hover">{cta}</button>
      </div>
    </div>
  );
}
