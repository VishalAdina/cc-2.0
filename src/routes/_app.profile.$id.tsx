import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Pencil, Code, ExternalLink, Trophy, Award, Sparkles, Users } from "lucide-react";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { SkillChip } from "@/components/cc/SkillChip";
import { currentUser, projects, achievements } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/profile/$id")({
  component: ProfilePage,
});

const TABS = ["Projects", "Achievements", "Activity", "TeamUPs"] as const;

const badgeColor: Record<string, string> = {
  winner: "bg-amber-100 text-amber-700",
  participant: "bg-primary-light text-primary",
  skill: "bg-emerald-100 text-emerald-700",
  community: "bg-violet-100 text-violet-700",
};

function ProfilePage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Projects");

  return (
    <div className="space-y-6">
      {/* Cover */}
      <div className="relative h-44 overflow-hidden rounded-xl bg-primary-light">
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(45deg, rgba(66,133,244,0.08) 0 2px, transparent 2px 16px)",
        }}/>
        <button className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-semibold text-foreground hover:bg-surface">
          <Pencil size={12}/> Edit Cover
        </button>
      </div>

      {/* Identity */}
      <div className="-mt-12 flex flex-col gap-4 px-2 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="rounded-full bg-card p-1 ring-0">
            <UserAvatar name={currentUser.name} size={80}/>
          </div>
          <div className="md:pb-1">
            <h1 className="font-display text-[28px] leading-tight text-foreground">{currentUser.name}</h1>
            <div className="text-[13px] text-muted-foreground">{currentUser.college} · {currentUser.branch} · {currentUser.year}</div>
            <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[12px] text-muted-foreground">
              <MapPin size={12}/>{currentUser.location}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-full border border-border bg-card px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface">Edit Profile</button>
          <button className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">Connect</button>
        </div>
      </div>

      <div className="space-y-3 px-2">
        <p className="text-[14px] text-foreground">{currentUser.bio}</p>
        <div className="flex flex-wrap gap-1.5">
          {currentUser.skills.map((s) => <SkillChip key={s} label={s}/>)}
        </div>
        <div className="font-mono text-[13px] text-muted-foreground">
          {currentUser.stats.projects} Projects · {currentUser.stats.achievements} Achievements · {currentUser.stats.profileViews} Profile Views
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border-subtle">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "relative px-4 py-2.5 text-[13px] font-semibold transition-colors",
              tab === t ? "text-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t}
            {tab === t && <motion.span layoutId="profileTab" className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-primary"/>}
          </button>
        ))}
      </div>

      {tab === "Projects" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
              <h3 className="font-sans text-[16px] font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{p.stack.map((s) => <SkillChip key={s} label={s}/>)}</div>
              <div className="mt-4 flex items-center justify-between text-[12px] text-muted-foreground">
                <span>{p.date}</span>
                <div className="flex gap-1">
                  <button className="rounded-full p-1.5 hover:bg-surface hover:text-foreground"><Code size={14}/></button>
                  <button className="rounded-full p-1.5 hover:bg-surface hover:text-foreground"><ExternalLink size={14}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Achievements" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <div key={a.id} className="rounded-xl border border-border bg-card p-5 text-center">
              <div className={cn("mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full", badgeColor[a.category])}>
                {a.category === "winner" && <Trophy size={22} strokeWidth={1.75}/>}
                {a.category === "participant" && <Sparkles size={22} strokeWidth={1.75}/>}
                {a.category === "skill" && <Award size={22} strokeWidth={1.75}/>}
                {a.category === "community" && <Users size={22} strokeWidth={1.75}/>}
              </div>
              <h3 className="mt-3 font-sans text-[14px] font-semibold text-foreground">{a.name}</h3>
              <p className="mt-1 text-[12px] text-muted-foreground">{a.description}</p>
              <div className="mt-2 font-mono text-[11px] text-muted-foreground">{a.date}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "Activity" && (
        <ol className="relative space-y-4 border-l-2 border-border-subtle pl-5">
          {[
            "Posted TeamUP for ML Hackathon · 2 days ago",
            "Applied to Freelance React Developer · 4 days ago",
            "Uploaded notes: OS Complete Notes · 1 week ago",
            "Joined Google DSC SRKR · 2 weeks ago",
            "Won Smart India Hackathon 2024 🏆 · 3 weeks ago",
          ].map((line, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-card"/>
              <div className="text-[13px] text-foreground">{line}</div>
            </li>
          ))}
        </ol>
      )}

      {tab === "TeamUPs" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            { title: "ML Hackathon Team", role: "ML Engineer + Backend", responses: 2, status: "Open" },
            { title: "SaaS Side Project", role: "Designer", responses: 5, status: "Filled" },
          ].map((t) => (
            <div key={t.title} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-sans text-[15px] font-semibold text-foreground">{t.title}</h3>
              <div className="mt-1 text-[13px] text-muted-foreground">Looking for: {t.role}</div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[12px] text-muted-foreground">{t.responses} responses</span>
                <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", t.status === "Open" ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-600")}>{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
