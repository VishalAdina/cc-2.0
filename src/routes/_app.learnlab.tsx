import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/learnlab")({
  component: LearnLabPage,
});

type Tab = "rooms" | "feed" | "challenges" | "leaderboard";

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: "rooms", label: "Rooms", emoji: "🏠" },
  { id: "feed", label: "Feed", emoji: "📰" },
  { id: "challenges", label: "Challenges", emoji: "⚡" },
  { id: "leaderboard", label: "Leaderboard", emoji: "🏆" },
];

function LearnLabPage() {
  const [tab, setTab] = useState<Tab>("rooms");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl tracking-tight text-foreground">LearnLab</h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Teach, learn, challenge — earn XP while building your Teach Score.
        </p>
      </div>

      {/* Pill switcher */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border-subtle bg-card p-1 shadow-soft">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors",
                active
                  ? "bg-[color:var(--navy-dark)] text-[#ccda47]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {tab === "rooms" && <RoomsTab />}
          {tab === "feed" && <FeedTab />}
          {tab === "challenges" && <ChallengesTab />}
          {tab === "leaderboard" && <LeaderboardTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   Shared bits
============================================================ */

const COLORS = {
  lime: "#ccda47",
  forest: "#0a3625",
  cream: "#f5f2ea",
  dark: "#0d1b0f",
  muted: "#6b7c6e",
  border: "#e2e8e4",
  coral: "#ff6b4a",
  sky: "#4a9eff",
  gold: "#f5a623",
  purple: "#8b5cf6",
};

const cardCls =
  "rounded-[14px] border border-[color:var(--color-border)] bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.25)]";

function PrimaryBtn({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex h-9 w-full items-center justify-center rounded-[10px] font-semibold text-[12px] transition-colors",
        "bg-[#0a3625] text-[#ccda47] hover:bg-[#ccda47] hover:text-[#0a3625]",
        className,
      )}
    >
      {children}
    </button>
  );
}

function OutlineBtn({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-[10px] border border-[#0a3625] px-4 font-semibold text-[12px] text-[#0a3625] transition-colors hover:bg-[#0a3625] hover:text-[#ccda47]",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Avatar({
  initials,
  size = 32,
  bg = COLORS.cream,
  color = COLORS.forest,
  ringLime = false,
}: {
  initials: string;
  size?: number;
  bg?: string;
  color?: string;
  ringLime?: boolean;
}) {
  return (
    <div
      className="inline-flex shrink-0 items-center justify-center font-bold"
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: bg,
        color,
        fontFamily: "DM Serif Display, ui-serif",
        fontSize: size * 0.42,
        border: ringLime ? `1.5px solid ${COLORS.lime}` : `1px solid ${COLORS.border}`,
      }}
    >
      {initials}
    </div>
  );
}

function DashedCard({
  emoji,
  title,
  subtitle,
  onClick,
}: {
  emoji: string;
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-[14px] border-[1.5px] border-dashed border-[color:var(--color-border)] bg-card px-6 py-6 text-center transition-colors hover:border-[#0a3625]"
    >
      <div className="text-2xl">{emoji}</div>
      <div className="mt-1 font-display text-[13px] font-semibold text-foreground">{title}</div>
      <div className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</div>
    </button>
  );
}

/* ============================================================
   TAB 1 — ROOMS
============================================================ */

type RoomStatus = "LIVE" | "SCHEDULED" | "OPEN" | "POD" | "TOMORROW";

const STATUS_COLOR: Record<RoomStatus, string> = {
  LIVE: COLORS.coral,
  SCHEDULED: COLORS.sky,
  OPEN: COLORS.lime,
  POD: COLORS.purple,
  TOMORROW: COLORS.sky,
};

const STATUS_LABEL: Record<RoomStatus, string> = {
  LIVE: "LIVE NOW",
  SCHEDULED: "IN 45 MIN",
  OPEN: "OPEN SESSION",
  POD: "STUDY POD",
  TOMORROW: "TOMORROW",
};

const ROOMS = [
  {
    status: "LIVE" as RoomStatus,
    title: "Trees & Graphs crash course",
    host: "Priya Shetty · CSE 4th yr",
    attendees: "👥 14 watching",
    cta: "Join Live",
    toastMsg: "+20 XP — room joined!",
  },
  {
    status: "SCHEDULED" as RoomStatus,
    title: "Op-Amp circuits explained simply",
    host: "Arjun Kumar · ECE 3rd yr",
    attendees: "👥 6 registered",
    cta: "Register",
    toastMsg: "+10 XP — you're registered!",
  },
  {
    status: "OPEN" as RoomStatus,
    title: "Firebase Q&A — ask me anything",
    host: "Meghana Naidu · CSE 3rd yr",
    attendees: "👥 3 present",
    cta: "Drop In",
    toastMsg: "+20 XP — room joined!",
  },
  {
    status: "TOMORROW" as RoomStatus,
    title: "Fluid mechanics intuition — visual approach",
    host: "Deepak Rao · MECH 4th yr",
    attendees: "👥 11 interested",
    cta: "Remind Me",
    toastMsg: "Reminder set! We'll notify you.",
  },
  {
    status: "POD" as RoomStatus,
    title: "DSA grind — daily 1hr session",
    host: "Self-organized · 4 regulars",
    attendees: "🔁 Meets daily at 9 PM",
    cta: "Join Pod",
    toastMsg: "+20 XP — pod joined!",
  },
];

function RoomsTab() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[15px] font-bold text-foreground">Live & Upcoming</h2>
        <PrimaryBtn
          className="!w-auto px-4"
          onClick={() => toast.success("Host room form opened (+15 XP)")}
        >
          + Host Room
        </PrimaryBtn>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ROOMS.map((r, i) => (
          <div key={i} className={cn(cardCls, "overflow-hidden")}>
            <div
              className="h-[3px] w-full"
              style={{ background: STATUS_COLOR[r.status] }}
            />
            <div className="p-5">
              <div className="flex items-center gap-1.5">
                {r.status === "LIVE" && (
                  <span
                    className="inline-block h-1.5 w-1.5 animate-blink rounded-full"
                    style={{ background: COLORS.coral }}
                  />
                )}
                <span
                  className="font-mono text-[9px] font-bold uppercase tracking-[0.12em]"
                  style={{ color: STATUS_COLOR[r.status] }}
                >
                  {STATUS_LABEL[r.status]}
                </span>
              </div>
              <h3 className="mt-2 font-display text-[13px] font-bold text-foreground">
                {r.title}
              </h3>
              <p className="mt-1 text-[11px] text-muted-foreground">{r.host}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">{r.attendees}</p>
              <div className="mt-4">
                <PrimaryBtn onClick={() => toast.success(r.toastMsg)}>{r.cta}</PrimaryBtn>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Study Pods */}
      <div>
        <h2 className="mb-3 font-display text-[14px] font-bold text-foreground">
          Active Study Pods
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            {
              name: "GATE ECE — Signals & Systems",
              schedule: "Daily · 8 PM",
              members: 8,
              avatars: [
                { i: "RK", c: COLORS.sky },
                { i: "AM", c: COLORS.purple },
                { i: "SN", c: COLORS.gold },
                { i: "DV", c: COLORS.coral },
              ],
            },
            {
              name: "Competitive Programming — Codeforces grind",
              schedule: "Mon/Wed/Fri · 7 PM",
              members: 5,
              avatars: [
                { i: "PK", c: COLORS.purple },
                { i: "TN", c: COLORS.sky },
                { i: "VK", c: COLORS.lime },
              ],
            },
          ].map((p, i) => (
            <div key={i} className={cn(cardCls, "p-5")}>
              <h3 className="font-display text-[13px] font-bold text-foreground">{p.name}</h3>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {p.avatars.map((a, ai) => (
                    <div
                      key={ai}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-white"
                      style={{ background: a.c }}
                    >
                      {a.i}
                    </div>
                  ))}
                </div>
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                  style={{ background: COLORS.cream, color: COLORS.forest }}
                >
                  {p.schedule}
                </span>
                <span className="text-[11px] text-muted-foreground">{p.members} members</span>
              </div>
              <div className="mt-4">
                <OutlineBtn
                  className="w-full"
                  onClick={() => toast.success("+20 XP — pod joined!")}
                >
                  Join Pod
                </OutlineBtn>
              </div>
            </div>
          ))}
        </div>
      </div>

      <DashedCard
        emoji="🙋"
        title="Post a learning request"
        subtitle={'"I need someone to explain Laplace transforms"'}
        onClick={() => toast.success("Request posted! Experts notified.")}
      />
    </div>
  );
}

/* ============================================================
   TAB 2 — FEED
============================================================ */

type PostType = "TEACH" | "TIL" | "CHALLENGE" | "PROJECT";

const TYPE_STYLE: Record<PostType, { bg: string; color: string }> = {
  TEACH: { bg: "#fff0ed", color: "#d14a2a" },
  TIL: { bg: "#f0f7ff", color: "#1a6db5" },
  CHALLENGE: { bg: "#fdf4e0", color: "#a06b00" },
  PROJECT: { bg: "#f0faf4", color: "#1a7a45" },
};

const POSTS = [
  {
    type: "TEACH" as PostType,
    initials: "AK",
    avatarBg: "#fff0ed",
    name: "Arjun Kumar",
    meta: "ECE 3rd yr · TS 94 · 2h ago",
    title: "Why I-V curves finally clicked for me (and how to never forget them)",
    body: "Spent 3 weeks confused. Then I mapped it to water pressure. Here's the exact mental model that worked...",
    tags: ["Analog Electronics", "ECE", "GATE prep"],
    likes: 47,
    comments: 12,
    cta: "Read →",
  },
  {
    type: "TIL" as PostType,
    initials: "PS",
    avatarBg: "#f0f7ff",
    name: "Priya Shetty",
    meta: "CSE 4th yr · TS 112 · 5h ago",
    title: "TIL: Binary search on answer — not just on arrays",
    body: "You can binary search the ANSWER SPACE when the problem has a monotonic property. Took me a contest to realize this.",
    tags: ["DSA", "Competitive", "Insight"],
    likes: 89,
    comments: 31,
    cta: "Read →",
  },
  {
    type: "CHALLENGE" as PostType,
    initials: "RV",
    avatarBg: "#fdf4e0",
    name: "Rahul Varma",
    meta: "MECH 2nd yr · TS 38 · 1d ago",
    title: "Can you design a simple heat exchanger? [30 min challenge]",
    body: "Basic constraints given. First 3 correct submissions get featured on my profile as 'peer reviewed.'",
    tags: ["Thermodynamics", "MECH", "Design"],
    likes: 23,
    comments: 8,
    cta: "Attempt →",
  },
  {
    type: "PROJECT" as PostType,
    initials: "MN",
    avatarBg: "#f0faf4",
    name: "Meghana Naidu",
    meta: "CSE 3rd yr · TS 67 · 2d ago",
    title: "Built a real-time bus tracker for our college route using Firebase + Maps API",
    body: "Full source code shared. The Firebase Realtime DB pattern took 2 weeks to get right — sharing the exact config.",
    tags: ["Firebase", "JavaScript", "Maps API", "Open Source"],
    likes: 156,
    comments: 44,
    cta: "View →",
  },
  {
    type: "TIL" as PostType,
    initials: "SK",
    avatarBg: "#f0f7ff",
    name: "Siddharth K",
    meta: "MECH 3rd yr · TS 41 · 3d ago",
    title: "TIL: You can simulate fluid flow in Fusion 360 for free — no ANSYS needed",
    body: "Spent 3 months assuming we needed ANSYS. Fusion 360's built-in sim is solid for coursework. Here's how to set it up in 10 minutes.",
    tags: ["MECH", "CAD", "Simulation", "Free Tools"],
    likes: 34,
    comments: 9,
    cta: "Read →",
  },
];

const FEED_FILTERS = ["All", "TEACH", "TIL", "CHALLENGE", "PROJECT"] as const;

function FeedTab() {
  const [filter, setFilter] = useState<(typeof FEED_FILTERS)[number]>("All");
  const [liked, setLiked] = useState<Record<number, boolean>>({});

  const filtered = useMemo(
    () => (filter === "All" ? POSTS : POSTS.filter((p) => p.type === filter)),
    [filter],
  );

  return (
    <div className="space-y-5">
      <DashedCard
        emoji="✏️"
        title="Share what you learned today"
        subtitle="Teach it · TIL it · Challenge it · Show it"
        onClick={() => toast.success("+25 XP — keep teaching!")}
      />

      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {FEED_FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide transition-colors",
                active
                  ? "bg-[#0a3625] text-[#ccda47]"
                  : "bg-[#f5f2ea] text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filtered.map((p, i) => {
          const isLiked = liked[i];
          const ts = TYPE_STYLE[p.type];
          return (
            <div key={i} className={cn(cardCls, "p-5")}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar initials={p.initials} bg={p.avatarBg} color={ts.color} />
                  <div>
                    <div className="text-[13px] font-semibold text-foreground">{p.name}</div>
                    <div className="text-[11px] text-muted-foreground">{p.meta}</div>
                  </div>
                </div>
                <span
                  className="rounded-full px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wide"
                  style={{ background: ts.bg, color: ts.color }}
                >
                  {p.type}
                </span>
              </div>

              <h3 className="mt-3 font-display text-[14px] font-bold text-foreground">
                {p.title}
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{p.body}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{ background: COLORS.cream, color: COLORS.forest }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[color:var(--color-border-subtle)] pt-3">
                <div className="flex items-center gap-4 text-[12px] text-muted-foreground">
                  <button
                    onClick={() => {
                      setLiked((s) => ({ ...s, [i]: !s[i] }));
                      if (!isLiked) toast.success("+5 XP — liked a learning post!");
                    }}
                    className="inline-flex items-center gap-1 transition-colors"
                    style={{ color: isLiked ? COLORS.coral : undefined }}
                  >
                    <span>{isLiked ? "❤" : "🤍"}</span>
                    <span>{p.likes + (isLiked ? 1 : 0)}</span>
                  </button>
                  <span className="inline-flex items-center gap-1">💬 {p.comments}</span>
                  <button
                    className="inline-flex items-center gap-1 hover:text-foreground"
                    onClick={() => toast.success("+10 XP — added to your learning queue!")}
                  >
                    🔖 Save
                  </button>
                </div>
                <PrimaryBtn
                  className="!w-auto px-4"
                  onClick={() => toast.success("+10 XP — added to your learning queue!")}
                >
                  {p.cta}
                </PrimaryBtn>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   TAB 3 — CHALLENGES
============================================================ */

type Difficulty = "Easy" | "Medium" | "Hard";

const CHALLENGES = [
  {
    title: "Reverse a linked list in 3 different ways",
    xp: 150,
    desc: "Set by Priya Shetty (TS 112). Any language. Top solution peer-reviewed on Priya's profile.",
    progress: 68,
    attempts: 34,
    solved: 23,
    days: 2,
    difficulty: "Hard" as Difficulty,
  },
  {
    title: "Explain Thevenin's theorem to a 10-year-old",
    xp: 100,
    desc: "Set by Arjun Kumar (TS 94). Best explanation voted by 20 peers wins. Tests true understanding.",
    progress: 42,
    attempts: 18,
    solved: 18,
    days: 5,
    difficulty: "Easy" as Difficulty,
  },
  {
    title: "Build a to-do app without any framework",
    xp: 200,
    desc: "Set by Meghana Naidu (TS 67). Vanilla JS only. Share GitHub link. She reviews top 3 personally.",
    progress: 25,
    attempts: 11,
    solved: 4,
    days: 6,
    difficulty: "Medium" as Difficulty,
  },
];

const DIFFS = ["All", "Easy", "Medium", "Hard"] as const;

function ChallengesTab() {
  const [diff, setDiff] = useState<(typeof DIFFS)[number]>("All");
  const [submitState, setSubmitState] = useState<Record<number, "idle" | "loading" | "done">>({});

  const filtered = useMemo(
    () => (diff === "All" ? CHALLENGES : CHALLENGES.filter((c) => c.difficulty === diff)),
    [diff],
  );

  const submit = (i: number) => {
    setSubmitState((s) => ({ ...s, [i]: "loading" }));
    setTimeout(() => {
      setSubmitState((s) => ({ ...s, [i]: "done" }));
      toast.success("+150 XP earned! Teach Score +3");
    }, 600);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-[15px] font-bold text-foreground">Weekly Challenges</h2>
          <p className="text-[11px] text-muted-foreground">Resets in 3d 14h</p>
        </div>
      </div>

      <div
        className="flex items-center justify-between rounded-[10px] border px-3.5 py-2.5"
        style={{
          background: "rgba(204, 218, 71, 0.10)",
          borderColor: COLORS.lime,
        }}
      >
        <div className="text-[12px] text-foreground">
          🔥 <strong>23 challenges attempted today</strong> · Top solver: Priya Shetty (+450 XP)
        </div>
        <button
          className="text-[11px] text-muted-foreground hover:text-foreground"
          onClick={() => toast("Showing all challenges")}
        >
          See All
        </button>
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {DIFFS.map((d) => {
          const active = diff === d;
          return (
            <button
              key={d}
              onClick={() => setDiff(d)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide transition-colors",
                active
                  ? "bg-[#0a3625] text-[#ccda47]"
                  : "bg-[#f5f2ea] text-muted-foreground hover:text-foreground",
              )}
            >
              {d}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filtered.map((c, i) => {
          const state = submitState[i] ?? "idle";
          return (
            <div
              key={i}
              className={cn(
                "rounded-[14px] border border-[color:var(--color-border)] bg-card p-5 transition-all duration-200",
                "hover:-translate-y-0.5 hover:border-[#f5a623] hover:shadow-[0_18px_40px_-24px_rgba(245,166,35,0.4)]",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="flex-1 font-display text-[14px] font-bold text-foreground">
                  {c.title}
                </h3>
                <span
                  className="rounded-md px-2 py-1 font-display text-[10px] font-bold tracking-wide text-white"
                  style={{ background: COLORS.gold }}
                >
                  +{c.xp} XP
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{c.desc}</p>

              <div className="mt-3">
                <div
                  className="h-1 w-full overflow-hidden rounded-[2px]"
                  style={{ background: COLORS.cream }}
                >
                  <div
                    className="h-full rounded-[2px]"
                    style={{ width: `${c.progress}%`, background: COLORS.gold }}
                  />
                </div>
                <div className="mt-1 text-right text-[10px] text-muted-foreground">
                  {c.progress}% completed
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-muted-foreground">
                <span>📝 {c.attempts} attempts</span>
                <span>✅ {c.solved} solved</span>
                <span>⏱ {c.days}d left</span>
                <span>·</span>
                <span className="font-semibold text-foreground">{c.difficulty}</span>
              </div>

              <div className="mt-4">
                <button
                  onClick={() => state === "idle" && submit(i)}
                  className={cn(
                    "inline-flex h-9 w-full items-center justify-center rounded-[10px] border-[1.5px] text-[12px] font-semibold transition-colors",
                    state === "done"
                      ? "border-[#0a3625] bg-[#0a3625] text-[#ccda47]"
                      : "border-[#0d1b0f] bg-[#f5f2ea] text-[#0d1b0f] hover:bg-[#0d1b0f] hover:text-[#ccda47]",
                  )}
                >
                  {state === "idle" && "Attempt Challenge →"}
                  {state === "loading" && "Submitting..."}
                  {state === "done" && "Submitted ✓"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <DashedCard
        emoji="⚡"
        title="Set a challenge for your campus"
        subtitle="Mad at a topic? Test if others really get it"
        onClick={() => toast.success("Challenge posted! +50 XP for setting it.")}
      />
    </div>
  );
}

/* ============================================================
   TAB 4 — LEADERBOARD
============================================================ */

const TIME_FILTERS = ["This Week", "This Month", "All Time"] as const;

const BASE_BOARD = [
  { rank: 4, name: "Rohit Sharma", branch: "CSE 2nd yr", ts: 58, xp: 1650, trend: "up", spots: 2 },
  { rank: 5, name: "Divya Menon", branch: "EEE 3rd yr", ts: 52, xp: 1540, trend: "up", spots: 5 },
  { rank: 6, name: "Kiran Babu", branch: "MECH 4th yr", ts: 49, xp: 1420, trend: "down", spots: 1 },
  { rank: 7, name: "Sneha Reddy", branch: "CSE 3rd yr", ts: 46, xp: 1380, trend: "up", spots: 3 },
  { rank: 8, name: "Tarun Nair", branch: "ECE 2nd yr", ts: 44, xp: 1290, trend: "down", spots: 2 },
  { rank: 9, name: "Pooja Iyer", branch: "CSE 4th yr", ts: 41, xp: 1180, trend: "flat", spots: 0 },
  { rank: 10, name: "Aditya Patel", branch: "MECH 3rd yr", ts: 39, xp: 1070, trend: "up", spots: 1 },
  // Insert current user at rank 14 conceptually — but spec shows list ranks 4–10
];

const AVATAR_COLORS = [COLORS.sky, COLORS.purple, COLORS.coral, COLORS.gold, COLORS.lime, COLORS.forest];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function LeaderboardTab() {
  const [time, setTime] = useState<(typeof TIME_FILTERS)[number]>("This Week");

  const board = useMemo(() => {
    const mult = time === "This Week" ? 1 : time === "This Month" ? 1.12 : 1.35;
    return BASE_BOARD.map((r) => ({ ...r, xp: Math.round(r.xp * mult) }));
  }, [time]);

  const earnedBadges = [
    { e: "🎓", l: "First Teach" },
    { e: "🔥", l: "7-Day Streak" },
    { e: "⚡", l: "Challenge Setter" },
    { e: "🏆", l: "Top 20 Campus" },
  ];
  const lockedBadges = [
    { e: "💡", l: "100 Helped" },
    { e: "🌟", l: "Teach Score 100" },
    { e: "🚀", l: "Room Host ×10" },
  ];

  const streaks = [
    { name: "Priya S.", days: 21, you: false },
    { name: "Arjun K.", days: 14, you: false },
    { name: "Vishal K. (YOU)", days: 7, you: true },
    { name: "Rohit S.", days: 5, you: false },
    { name: "Divya M.", days: 3, you: false },
  ];

  return (
    <div className="space-y-6">
      {/* Personal rank hero */}
      <div
        className="rounded-[14px] p-[18px] text-white"
        style={{
          background: `linear-gradient(135deg, ${COLORS.forest} 0%, #1a4a2e 100%)`,
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div
              className="font-display text-[36px] font-extrabold leading-none"
              style={{ color: COLORS.lime }}
            >
              #14
            </div>
            <div className="mt-1 text-[12px]" style={{ color: "rgba(255,255,255,0.6)" }}>
              Your Campus Rank
            </div>
            <div className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              of 847 students
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <div className="text-right">
              <span
                className="font-display text-[20px] font-bold"
                style={{ color: COLORS.lime }}
              >
                73
              </span>{" "}
              <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                Teach Score
              </span>
            </div>
            <div
              className="font-display text-[15px] font-bold"
              style={{ color: COLORS.gold }}
            >
              1,240 XP
            </div>
            <div className="text-[12px]">🔥 7-day streak</div>
          </div>
        </div>

        <div
          className="mt-3 border-t pt-3"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <div className="flex items-center justify-between">
            <div className="text-[11px]" style={{ color: COLORS.lime }}>
              ↑ 3 spots this week
            </div>
          </div>
          <div
            className="mt-2 h-1 w-full overflow-hidden rounded-[2px]"
            style={{ background: "rgba(255,255,255,0.12)" }}
          >
            <div
              className="h-full rounded-[2px]"
              style={{ width: "62%", background: COLORS.lime }}
            />
          </div>
          <div
            className="mt-1 text-[10px]"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            760 XP to reach #11
          </div>
        </div>
      </div>

      {/* Time filters */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {TIME_FILTERS.map((f) => {
          const active = time === f;
          return (
            <button
              key={f}
              onClick={() => setTime(f)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide transition-colors",
                active
                  ? "bg-[#0a3625] text-[#ccda47]"
                  : "bg-[#f5f2ea] text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Podium */}
      <div className="grid grid-cols-3 items-end gap-3">
        {[
          { medal: "🥈", name: "Arjun Kumar", branch: "ECE 3rd yr", ts: 94, xp: 2210, ini: "AK", first: false, color: COLORS.purple },
          { medal: "🥇", name: "Priya Shetty", branch: "CSE 4th yr", ts: 112, xp: 2840, ini: "PS", first: true, color: COLORS.sky },
          { medal: "🥉", name: "Meghana Naidu", branch: "CSE 3rd yr", ts: 67, xp: 1890, ini: "MN", first: false, color: COLORS.coral },
        ].map((p, i) => (
          <div
            key={i}
            className={cn(
              "rounded-[12px] border bg-card p-3 text-center",
              p.first
                ? "border-[#ccda47] pt-6"
                : "border-[color:var(--color-border)] pt-4",
            )}
          >
            <div className="text-xl">{p.medal}</div>
            <div className="mt-1 flex justify-center">
              <Avatar
                initials={p.ini}
                size={p.first ? 44 : 36}
                bg={p.color}
                color="#fff"
                ringLime={p.first}
              />
            </div>
            <div className="mt-2 font-display text-[12px] font-bold text-foreground">
              {p.name}
            </div>
            <div className="text-[10px] text-muted-foreground">{p.branch}</div>
            <div
              className="mt-1 font-display text-[13px] font-bold"
              style={{ color: COLORS.lime }}
            >
              TS {p.ts}
            </div>
            <div
              className="mx-auto mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ background: COLORS.cream, color: COLORS.gold }}
            >
              {p.xp.toLocaleString()} XP
            </div>
          </div>
        ))}
      </div>

      {/* Rank list 4-10 + current user */}
      <div className="space-y-2">
        {board.map((r, idx) => (
          <div
            key={r.rank}
            className="flex items-center gap-3 rounded-[10px] border border-[color:var(--color-border)] bg-card px-3.5 py-2.5"
          >
            <div className="w-7 font-display text-[14px] font-bold text-muted-foreground">
              {r.rank}
            </div>
            <Avatar
              initials={initials(r.name)}
              size={28}
              bg={AVATAR_COLORS[idx % AVATAR_COLORS.length]}
              color="#fff"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{r.name}</div>
              <div className="text-[11px] text-muted-foreground">{r.branch}</div>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ background: COLORS.cream, color: COLORS.forest }}
            >
              TS {r.ts}
            </span>
            <div className="font-display text-[13px] font-bold" style={{ color: COLORS.gold }}>
              {r.xp.toLocaleString()}
            </div>
            <div
              className="w-10 text-right text-[10px] font-semibold"
              style={{
                color:
                  r.trend === "up"
                    ? "#1a7a45"
                    : r.trend === "down"
                      ? COLORS.coral
                      : COLORS.muted,
              }}
            >
              {r.trend === "up" ? "↑" : r.trend === "down" ? "↓" : "→"}
              {r.spots > 0 ? r.spots : ""}
            </div>
          </div>
        ))}

        {/* Current user highlight */}
        <div
          className="flex items-center gap-3 rounded-[10px] border border-[color:var(--color-border)] bg-card px-3.5 py-2.5"
          style={{
            borderLeft: `2px solid ${COLORS.lime}`,
            background: "rgba(204,218,71,0.05)",
          }}
        >
          <div className="w-7 font-display text-[14px] font-bold text-foreground">14</div>
          <Avatar initials="VK" size={28} bg={COLORS.forest} color="#fff" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold text-foreground">
              Vishal Kumar (YOU)
            </div>
            <div className="text-[11px] text-muted-foreground">CSE 3rd yr</div>
          </div>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ background: COLORS.cream, color: COLORS.forest }}
          >
            TS 73
          </span>
          <div className="font-display text-[13px] font-bold" style={{ color: COLORS.gold }}>
            1,240
          </div>
          <div className="w-10 text-right text-[10px] font-semibold" style={{ color: "#1a7a45" }}>
            ↑3
          </div>
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="mb-3 font-display text-[13px] font-bold text-foreground">Your Badges</h3>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {earnedBadges.map((b) => (
            <button
              key={b.l}
              onClick={() => toast.success(`Badge unlocked: ${b.l} 🎉`)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold"
              style={{
                background: COLORS.cream,
                color: COLORS.dark,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <span>{b.e}</span>
              <span>{b.l}</span>
            </button>
          ))}
          {lockedBadges.map((b) => (
            <button
              key={b.l}
              onClick={() => toast("Keep going! Almost there 💪")}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold opacity-50"
              style={{
                background: COLORS.cream,
                color: COLORS.dark,
                border: `1.5px dashed ${COLORS.border}`,
              }}
            >
              <span>{b.e}</span>
              <span>{b.l}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Streak leaderboard */}
      <div>
        <h3 className="mb-3 font-display text-[13px] font-bold text-foreground">
          Longest Active Streaks
        </h3>
        <div className="space-y-2">
          {streaks.map((s, i) => (
            <div
              key={i}
              onClick={() =>
                s.you && toast("Don't break the chain! Come back tomorrow. 🔥")
              }
              className={cn(
                "flex items-center justify-between rounded-[10px] border border-[color:var(--color-border)] bg-card px-3.5 py-2",
                s.you && "cursor-pointer",
              )}
              style={
                s.you
                  ? {
                      borderLeft: `2px solid ${COLORS.lime}`,
                      background: "rgba(204,218,71,0.05)",
                    }
                  : undefined
              }
            >
              <div className="flex items-center gap-2">
                <span>🔥</span>
                <span className="text-[13px] font-semibold text-foreground">{s.name}</span>
              </div>
              <div
                className="font-display text-[13px] font-bold"
                style={{ color: COLORS.lime }}
              >
                {s.days} days
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
