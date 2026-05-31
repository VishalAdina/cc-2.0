import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search, Briefcase, MapPin, Users, MessageCircle, Clock, X, Star,
  GitBranch, GitFork, CheckCircle2, Lock, Download, Send, Sparkles,
  Trophy, Award, Medal, Flame, Zap, ChevronRight, FileText, Code2,
  Database, Palette, ExternalLink, Mic, FileSearch, Link2, MessageSquare,
} from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { SkillChip } from "@/components/cc/SkillChip";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/alumni")({
  component: AlumniPage,
});

/* ============================================================
   MOCK DATA — local to this page
============================================================ */

type Service = "Mock Interview" | "Resume Review" | "Referral Advice" | "Career Chat";
type Availability = "available" | "limited" | "unavailable";

type AlumniConnect = {
  id: string;
  name: string;
  batch: number;
  role: string;
  company: string;
  ctc: number; // LPA
  skills: string[];
  services: Service[];
  availability: Availability;
};

const CONNECT_ALUMNI: AlumniConnect[] = [
  { id: "c1", name: "Ananya Rao", batch: 2021, role: "SDE-2", company: "Google", ctc: 48, skills: ["System Design", "Go", "Kubernetes", "GCP"], services: ["Mock Interview", "Referral Advice", "Career Chat"], availability: "available" },
  { id: "c2", name: "Karthik Menon", batch: 2020, role: "Senior SWE", company: "Microsoft", ctc: 42, skills: ["C#", ".NET", "Azure", "Distributed Systems"], services: ["Mock Interview", "Resume Review"], availability: "limited" },
  { id: "c3", name: "Divya Suresh", batch: 2022, role: "Software Engineer", company: "Zoho", ctc: 14, skills: ["Java", "Spring", "MySQL"], services: ["Resume Review", "Career Chat"], availability: "available" },
  { id: "c4", name: "Rohan Iyer", batch: 2019, role: "SDE-3", company: "Amazon", ctc: 52, skills: ["AWS", "DynamoDB", "System Design"], services: ["Mock Interview", "Referral Advice"], availability: "limited" },
  { id: "c5", name: "Sneha Pillai", batch: 2023, role: "Systems Engineer", company: "Infosys", ctc: 6, skills: ["Java", "Spring Boot", "SQL"], services: ["Resume Review", "Career Chat"], availability: "available" },
  { id: "c6", name: "Aditya Verma", batch: 2021, role: "SDE-2", company: "Swiggy", ctc: 36, skills: ["Node.js", "Kafka", "Redis", "MongoDB"], services: ["Mock Interview", "Referral Advice", "Career Chat"], availability: "available" },
  { id: "c7", name: "Meera Nair", batch: 2020, role: "Data Engineer", company: "BYJU's", ctc: 22, skills: ["Python", "Airflow", "Spark"], services: ["Resume Review"], availability: "unavailable" },
  { id: "c8", name: "Varun Kapoor", batch: 2022, role: "Associate Engineer", company: "TCS", ctc: 8, skills: ["Angular", "Java", "REST"], services: ["Career Chat", "Resume Review"], availability: "limited" },
];

const ALL_COMPANIES = Array.from(new Set(CONNECT_ALUMNI.map((a) => a.company)));
const ALL_SKILLS = Array.from(new Set(CONNECT_ALUMNI.flatMap((a) => a.skills)));

const SERVICE_META: Record<Service, { icon: any; emoji: string }> = {
  "Mock Interview": { icon: Mic, emoji: "🎤" },
  "Resume Review": { icon: FileSearch, emoji: "📄" },
  "Referral Advice": { icon: Link2, emoji: "🔗" },
  "Career Chat": { icon: MessageSquare, emoji: "💬" },
};

/* War Rooms */
type WarRoom = {
  id: string;
  company: string;
  abbr: string;
  title: string;
  leadName: string;
  leadRole: string;
  closesInDays: number;
  tags: string[];
  students: number;
  hosts: number;
  resources: number;
  archived?: boolean;
};

const WAR_ROOMS: WarRoom[] = [
  { id: "w1", company: "TCS", abbr: "TCS", title: "TCS NQT Prep Sprint", leadName: "Varun Kapoor", leadRole: "Associate Engineer @ TCS", closesInDays: 6, tags: ["DSA", "Aptitude", "HR Round"], students: 47, hosts: 3, resources: 12 },
  { id: "w2", company: "Amazon", abbr: "AMZ", title: "Amazon SDE-1 Loop Bootcamp", leadName: "Rohan Iyer", leadRole: "SDE-3 @ Amazon", closesInDays: 4, tags: ["DSA", "System Design", "Leadership Principles"], students: 62, hosts: 4, resources: 18 },
  { id: "w3", company: "Zoho", abbr: "ZH", title: "Zoho 4-Round Cracking Room", leadName: "Divya Suresh", leadRole: "Software Engineer @ Zoho", closesInDays: 9, tags: ["DSA", "Project Walkthrough", "HR Round"], students: 34, hosts: 2, resources: 9 },
  { id: "w4", company: "Infosys", abbr: "INF", title: "Infosys Power Programmer Drive", leadName: "Sneha Pillai", leadRole: "Systems Engineer @ Infosys", closesInDays: 0, tags: ["DSA", "Aptitude"], students: 81, hosts: 2, resources: 14, archived: true },
  { id: "w5", company: "Microsoft", abbr: "MS", title: "Microsoft Codess Internship Prep", leadName: "Karthik Menon", leadRole: "Senior SWE @ Microsoft", closesInDays: 0, tags: ["DSA", "System Design"], students: 55, hosts: 3, resources: 16, archived: true },
  { id: "w6", company: "Swiggy", abbr: "SW", title: "Swiggy Backend Internship Loop", leadName: "Aditya Verma", leadRole: "SDE-2 @ Swiggy", closesInDays: 0, tags: ["Node.js", "LLD", "System Design"], students: 41, hosts: 2, resources: 11, archived: true },
];

const ROOM_RESOURCES = [
  { id: "r1", title: "DSA Patterns Cheatsheet (PDF)", type: "PDF" },
  { id: "r2", title: "TCS NQT — Pattern Analysis 2023-24", type: "DOC" },
  { id: "r3", title: "Aptitude — 200 solved problems", type: "PDF" },
  { id: "r4", title: "HR Round — Most asked + scripts", type: "PDF" },
  { id: "r5", title: "Mock Test Recording (Aug)", type: "LINK" },
];
const ROOM_FEED = [
  { id: "m1", from: "Priya M.", role: "Student", text: "How deep does NQT go on graphs? BFS only or DFS too?" },
  { id: "m2", from: "Varun Kapoor", role: "Alumni · TCS", text: "Both — but it's surface-level. Focus more on arrays + strings, that's 60% of the paper.", host: true },
  { id: "m3", from: "Arjun K.", role: "Student", text: "Any pattern recently for the coding section?" },
  { id: "m4", from: "Varun Kapoor", role: "Alumni · TCS", text: "Sliding window + 2-pointer questions are hot this season. I'll pin a list tonight.", host: true },
  { id: "m5", from: "Sneha Pillai", role: "Alumni · Infosys", text: "Same trend on Infosys side. Stack-based problems coming back too.", host: true },
  { id: "m6", from: "Ravi T.", role: "Student", text: "Is HR round actually filtering people or just formal?" },
  { id: "m7", from: "Varun Kapoor", role: "Alumni · TCS", text: "It filters. Be specific in 'tell me about yourself' — name 1 project, 1 outcome, 1 learning.", host: true },
  { id: "m8", from: "Meera Nair", role: "Alumni · BYJU's", text: "+1 — and avoid memorised answers. They notice.", host: true },
];

/* Git-Journey */
type Journey = {
  id: string;
  name: string;
  batch: number;
  role: string;
  company: string;
  title: string;
  phases: string[];
  forks: number;
  duration: string;
  skills: string[];
  milestones: { phase: string; goal: string; resources: string[] }[];
};

const JOURNEYS: Journey[] = [
  {
    id: "j1", name: "Ananya Rao", batch: 2021, role: "SDE-2", company: "Google",
    title: "From Zero DSA to Google SDE-2 in 3 Years",
    phases: ["Foundations", "DSA Grind", "System Design", "Interview Loop", "Offer"],
    forks: 234, duration: "3 years", skills: ["DSA", "System Design", "Go"],
    milestones: [
      { phase: "Month 1–2", goal: "Build CS foundations: OS, DBMS, Networks", resources: ["CS50", "OS Galvin Ch. 1–6", "GfG OS Notes"] },
      { phase: "Month 3–8", goal: "DSA grind — 350 problems across patterns", resources: ["Striver SDE Sheet", "NeetCode 150", "LC Daily"] },
      { phase: "Month 9–14", goal: "Build 2 portfolio projects in Go + open source", resources: ["Build-your-own-X", "Go by Example", "First PR guide"] },
      { phase: "Year 2", goal: "System Design + start applying to senior orgs", resources: ["DDIA", "Grokking SD", "Alex Xu Vol 1"] },
      { phase: "Final 6 mo", goal: "Mock loops + behavioural prep + Google interview", resources: ["Pramp", "interviewing.io", "Mock w/ alumni"] },
    ],
  },
  {
    id: "j2", name: "Karthik Menon", batch: 2020, role: "Senior SWE", company: "Microsoft",
    title: "Tier-3 College → Microsoft via Off-Campus",
    phases: ["Skill Up", "Projects", "Referrals", "Interviews", "Offer"],
    forks: 178, duration: "2.5 years", skills: ["C#", ".NET", "Azure"],
    milestones: [
      { phase: "Month 1–3", goal: "Pick stack (.NET) and ship one real project", resources: ["MS Learn", "Scott Hanselman blog"] },
      { phase: "Month 4–9", goal: "DSA + 2 deployed apps with auth + payments", resources: ["NeetCode", "Stripe docs"] },
      { phase: "Month 10–18", goal: "Cold-DM 100 alumni for referral context", resources: ["LinkedIn outreach scripts"] },
      { phase: "Month 19–24", goal: "Loop prep — 4 rounds (2 coding, 1 design, 1 behav.)", resources: ["Grokking Coding", "STAR method guide"] },
      { phase: "Month 25–30", goal: "Microsoft IDC interview & offer", resources: ["Internal referrals", "Mock with alumni"] },
    ],
  },
  {
    id: "j3", name: "Aditya Verma", batch: 2021, role: "SDE-2", company: "Swiggy",
    title: "From College Hackathons to Swiggy Backend",
    phases: ["Hackathons", "Internship", "Full-time", "Promotion"],
    forks: 142, duration: "2 years", skills: ["Node.js", "Kafka", "Redis"],
    milestones: [
      { phase: "Year 1", goal: "Win 3 hackathons — focus on shipping speed", resources: ["Devfolio", "MLH"] },
      { phase: "Year 2", goal: "Backend internship at a high-scale startup", resources: ["Cuvette", "Wellfound"] },
      { phase: "Final Sem", goal: "PPO + Swiggy SDE-1 off-campus", resources: ["LLD playlist", "Concurrency in Go"] },
      { phase: "Year 1 @ Job", goal: "Own a Kafka pipeline → promotion to SDE-2", resources: ["Confluent docs", "DDIA"] },
    ],
  },
  {
    id: "j4", name: "Divya Suresh", batch: 2022, role: "Software Engineer", company: "Zoho",
    title: "Cracking Zoho's 4-Round Filter (Tier-2 Product Co.)",
    phases: ["Aptitude", "Coding", "Advanced", "HR"],
    forks: 96, duration: "8 months", skills: ["Java", "Spring", "MySQL"],
    milestones: [
      { phase: "Month 1–2", goal: "Aptitude — IndiaBix + previous papers", resources: ["IndiaBix", "PrepInsta"] },
      { phase: "Month 3–4", goal: "Coding round 1 — basic to intermediate DSA", resources: ["Striver A2Z Sheet"] },
      { phase: "Month 5–6", goal: "Advanced round — OOP design + LLD", resources: ["Low Level Design Primer"] },
      { phase: "Month 7–8", goal: "Tech HR + final HR — clarity on projects", resources: ["Mock interviews"] },
    ],
  },
];

/* Bounties */
type BountyCategory = "Design" | "Development" | "Documentation" | "Data";
type Bounty = {
  id: string;
  title: string;
  category: BountyCategory;
  postedBy: string;
  postedRole: string;
  description: string;
  daysLeft: number;
  submissions: number;
  status: string;
  rewards: { tier: "gold" | "silver" | "bronze"; label: string }[];
};

const BOUNTIES: Bounty[] = [
  {
    id: "b1", title: "Figma Landing Page for Internal HR Tool", category: "Design",
    postedBy: "Ananya Rao", postedRole: "SDE-2 @ Google", daysLeft: 2,
    description: "Design a clean, modern landing page (desktop + mobile) for an internal HR onboarding tool. Should communicate trust, speed, and clarity.",
    submissions: 23, status: "In Peer Review",
    rewards: [
      { tier: "gold", label: "Fast-track Referral" },
      { tier: "silver", label: "1-on-1 Mock Interview" },
      { tier: "bronze", label: "LinkedIn Recommendation" },
    ],
  },
  {
    id: "b2", title: "Python Script to Auto-sort Slack Notifications", category: "Development",
    postedBy: "Aditya Verma", postedRole: "SDE-2 @ Swiggy", daysLeft: 7,
    description: "A CLI script that reads exported Slack notification JSON and buckets by priority + channel. Bonus for a tiny TUI.",
    submissions: 14, status: "Accepting Submissions",
    rewards: [
      { tier: "gold", label: "Internal Referral + Code Review" },
      { tier: "silver", label: "1-on-1 Career Chat" },
      { tier: "bronze", label: "LinkedIn Endorsement" },
    ],
  },
  {
    id: "b3", title: "API Documentation Guide for Payment Module", category: "Documentation",
    postedBy: "Karthik Menon", postedRole: "Senior SWE @ Microsoft", daysLeft: 4,
    description: "Write developer-grade docs for a mock payments REST API. Must include auth, idempotency, error matrix, and 3 code samples.",
    submissions: 9, status: "Accepting Submissions",
    rewards: [
      { tier: "gold", label: "Referral to MS Docs Team" },
      { tier: "silver", label: "Resume Review (deep)" },
      { tier: "bronze", label: "LinkedIn Recommendation" },
    ],
  },
  {
    id: "b4", title: "Dashboard UI for Attendance Tracker", category: "Design",
    postedBy: "Divya Suresh", postedRole: "Software Engineer @ Zoho", daysLeft: 1,
    description: "Design a single dashboard screen for a student attendance tracker — show %, subject breakdown, and a 'safe to bunk' indicator.",
    submissions: 31, status: "Closing — Final Hour",
    rewards: [
      { tier: "gold", label: "Zoho Design Team Referral" },
      { tier: "silver", label: "Portfolio Review" },
      { tier: "bronze", label: "LinkedIn Recommendation" },
    ],
  },
  {
    id: "b5", title: "Data Cleaning Script for Placement Records CSV", category: "Data",
    postedBy: "Meera Nair", postedRole: "Data Engineer @ BYJU's", daysLeft: 9,
    description: "Pandas script that normalises 5k+ placement rows: dedup, fix CTC formats, infer missing branch. Output a clean parquet.",
    submissions: 6, status: "Accepting Submissions",
    rewards: [
      { tier: "gold", label: "Data Team Referral" },
      { tier: "silver", label: "1-on-1 Mock Interview" },
      { tier: "bronze", label: "LinkedIn Endorsement" },
    ],
  },
  {
    id: "b6", title: "React Component Library for Admin Panel", category: "Development",
    postedBy: "Rohan Iyer", postedRole: "SDE-3 @ Amazon", daysLeft: 3,
    description: "Build 6 reusable React + TS components (Table, Modal, Drawer, Toast, Tabs, Form). Storybook required. A11y matters.",
    submissions: 17, status: "In Peer Review",
    rewards: [
      { tier: "gold", label: "Amazon SDE Referral" },
      { tier: "silver", label: "Architecture Review Session" },
      { tier: "bronze", label: "LinkedIn Recommendation" },
    ],
  },
];

const CATEGORY_META: Record<BountyCategory, { icon: any; accent: string; chipBg: string; chipText: string; border: string }> = {
  Design:        { icon: Palette,  accent: "bg-rose-500",    chipBg: "bg-rose-50",    chipText: "text-rose-700",    border: "border-l-rose-500" },
  Development:   { icon: Code2,    accent: "bg-violet-500",  chipBg: "bg-violet-50",  chipText: "text-violet-700",  border: "border-l-violet-500" },
  Documentation: { icon: FileText, accent: "bg-sky-500",     chipBg: "bg-sky-50",     chipText: "text-sky-700",     border: "border-l-sky-500" },
  Data:          { icon: Database, accent: "bg-emerald-500", chipBg: "bg-emerald-50", chipText: "text-emerald-700", border: "border-l-emerald-500" },
};

/* ============================================================
   PAGE
============================================================ */

type Tab = "connect" | "warrooms" | "journey" | "bounties";

function AlumniPage() {
  const [tab, setTab] = useState<Tab>("bounties");
  const [credits, setCredits] = useState(3);

  const TABS: { id: Tab; label: string; icon: any }[] = [
    { id: "connect",  label: "Connect",     icon: Users },
    { id: "warrooms", label: "War Rooms",   icon: Flame },
    { id: "journey",  label: "Git-Journey", icon: GitBranch },
    { id: "bounties", label: "Bounties",    icon: Trophy },
  ];

  return (
    <div className="space-y-6">
      <Toaster />
      <PageHeader
        title="Alumni"
        subtitle="Connect with seniors, join prep war rooms, fork their journeys, and earn bounties."
        action={
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-semibold text-foreground shadow-soft">
            <Sparkles size={13} className="text-primary" />
            <span>{credits}</span>
            <span className="text-muted-foreground">Connect Credits</span>
          </div>
        }
      />

      {/* Tab bar */}
      <div className="sticky top-0 z-20 -mx-2 bg-background/80 px-2 py-2 backdrop-blur">
        <div className="inline-flex w-full max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-card p-1 no-scrollbar">
          {TABS.map((t) => {
            const Active = tab === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors",
                  Active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {Active && (
                  <motion.span
                    layoutId="alumni-tab-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon size={14} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22 }}
        >
          {tab === "connect"  && <ConnectTab credits={credits} setCredits={setCredits} />}
          {tab === "warrooms" && <WarRoomsTab />}
          {tab === "journey"  && <JourneyTab />}
          {tab === "bounties" && <BountiesTab credits={credits} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   TAB 1 — CONNECT
============================================================ */

function ConnectTab({ credits, setCredits }: { credits: number; setCredits: (n: number) => void }) {
  const [companies, setCompanies] = useState<Set<string>>(new Set());
  const [skills, setSkills] = useState<Set<string>>(new Set());
  const [batch, setBatch] = useState<string>("all");
  const [ctc, setCtc] = useState<number>(50);
  const [modalFor, setModalFor] = useState<AlumniConnect | null>(null);

  const filtered = useMemo(() => {
    return CONNECT_ALUMNI.filter((a) => {
      if (companies.size && !companies.has(a.company)) return false;
      if (skills.size && !a.skills.some((s) => skills.has(s))) return false;
      if (batch !== "all" && a.batch !== Number(batch)) return false;
      if (a.ctc > ctc) return false;
      return true;
    });
  }, [companies, skills, batch, ctc]);

  const toggle = (set: Set<string>, val: string, fn: (s: Set<string>) => void) => {
    const next = new Set(set);
    if (next.has(val)) next.delete(val); else next.add(val);
    fn(next);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
      {/* Sidebar filters */}
      <aside className="space-y-5 rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-20 lg:self-start">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[18px] text-foreground">Filters</h3>
          <button
            onClick={() => { setCompanies(new Set()); setSkills(new Set()); setBatch("all"); setCtc(50); }}
            className="text-[12px] font-semibold text-primary hover:text-primary-hover"
          >
            Reset
          </button>
        </div>

        <FilterSection label="Company">
          <div className="flex flex-wrap gap-1.5">
            {ALL_COMPANIES.map((c) => (
              <button
                key={c}
                onClick={() => toggle(companies, c, setCompanies)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  companies.has(c)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-surface",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </FilterSection>

        <FilterSection label="Skills">
          <div className="flex flex-wrap gap-1.5">
            {ALL_SKILLS.slice(0, 12).map((s) => (
              <button
                key={s}
                onClick={() => toggle(skills, s, setSkills)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  skills.has(s)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </FilterSection>

        <FilterSection label="Graduation Batch">
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="all">All batches</option>
            {[2018,2019,2020,2021,2022,2023,2024].map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </FilterSection>

        <FilterSection label={`CTC up to ₹${ctc} LPA`}>
          <input
            type="range" min={4} max={50} value={ctc}
            onChange={(e) => setCtc(Number(e.target.value))}
            className="w-full accent-[color:var(--primary)]"
          />
          <div className="mt-1 flex justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            <span>4 LPA</span><span>50 LPA</span>
          </div>
        </FilterSection>
      </aside>

      {/* Cards grid */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[13px] text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span> alumni match your filters
          </p>
        </div>
        <motion.div
          initial="hidden" animate="show"
          variants={{ hidden:{}, show:{ transition:{ staggerChildren: 0.04 }}}}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {filtered.map((a) => <ConnectCard key={a.id} a={a} onRequest={() => setModalFor(a)} />)}
        </motion.div>
      </div>

      <AnimatePresence>
        {modalFor && (
          <RequestSessionModal
            alumni={modalFor}
            credits={credits}
            onClose={() => setModalFor(null)}
            onSubmit={() => {
              setCredits(Math.max(0, credits - 1));
              setModalFor(null);
              toast.success("Session request sent", { description: "1 Connect Credit used. You'll hear back within 48 hours." });
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
      {children}
    </div>
  );
}

function ConnectCard({ a, onRequest }: { a: AlumniConnect; onRequest: () => void }) {
  const availDot = a.availability === "available" ? "bg-emerald-500"
                 : a.availability === "limited"   ? "bg-amber-500"
                                                  : "bg-muted-foreground/40";
  const availLabel = a.availability === "available" ? "Available"
                   : a.availability === "limited"   ? "Limited"
                                                    : "Unavailable";

  return (
    <motion.div
      variants={{ hidden:{ opacity:0, y:12 }, show:{ opacity:1, y:0 }}}
      className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card-hover"
    >
      <div className="flex items-start gap-3">
        <UserAvatar name={a.name} size={48} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-sans text-[15px] font-semibold text-foreground">{a.name}</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
              <span className={cn("h-1.5 w-1.5 rounded-full", availDot)} />
              {availLabel}
            </span>
          </div>
          <div className="mt-0.5 truncate text-[12.5px] text-muted-foreground">Batch {a.batch}</div>
          <div className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-foreground">
            <Briefcase size={12} className="text-muted-foreground" /> {a.role} <span className="text-muted-foreground">@</span> {a.company}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-foreground">₹{a.ctc} LPA</span>
        {a.skills.slice(0, 3).map((s) => <SkillChip key={s} label={s} />)}
        {a.skills.length > 3 && <span className="text-[11px] text-muted-foreground">+{a.skills.length - 3}</span>}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {a.services.map((s) => (
          <span key={s} className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-foreground">
            <span>{SERVICE_META[s].emoji}</span>{s}
          </span>
        ))}
      </div>

      <button
        onClick={onRequest}
        disabled={a.availability === "unavailable"}
        className="mt-4 inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        Request Session
      </button>
    </motion.div>
  );
}

function RequestSessionModal({
  alumni, credits, onClose, onSubmit,
}: { alumni: AlumniConnect; credits: number; onClose: () => void; onSubmit: () => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [service, setService] = useState<Service | null>(alumni.services[0] ?? null);
  const [built, setBuilt] = useState(""); const [outcome, setOutcome] = useState(""); const [status, setStatus] = useState("");
  const canSubmit = service && built.trim() && outcome.trim() && status && credits > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.97 }}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-float"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-border-subtle p-5">
          <div className="flex items-start gap-3">
            <UserAvatar name={alumni.name} size={40} />
            <div>
              <h3 className="font-display text-[20px] leading-tight text-foreground">Request a Session</h3>
              <p className="text-[12.5px] text-muted-foreground">with {alumni.name} · {alumni.role} @ {alumni.company}</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-muted-foreground hover:bg-surface hover:text-foreground"><X size={16} /></button>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary-light px-3 py-2 text-[12.5px] font-semibold text-[color:var(--primary-hover)]">
            <Sparkles size={14} /> You have {credits} Connect Credit{credits === 1 ? "" : "s"} remaining this month
          </div>

          {step === 1 ? (
            <>
              <FilterSection label="Pick service">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {alumni.services.map((s) => {
                    const active = service === s;
                    return (
                      <button
                        key={s}
                        onClick={() => setService(s)}
                        className={cn(
                          "flex items-start gap-2 rounded-xl border p-3 text-left transition-colors",
                          active ? "border-primary bg-primary-light" : "border-border bg-card hover:bg-surface",
                        )}
                      >
                        <span className="text-lg leading-none">{SERVICE_META[s].emoji}</span>
                        <div>
                          <div className="text-[13px] font-semibold text-foreground">{s}</div>
                          <div className="text-[11px] text-muted-foreground">~30 min · async-friendly</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </FilterSection>
              <div className="flex justify-end gap-2 pt-1">
                <button onClick={onClose} className="rounded-full border border-border px-4 py-1.5 text-[13px] font-semibold text-foreground hover:bg-surface">Cancel</button>
                <button onClick={() => setStep(2)} disabled={!service} className="rounded-full bg-primary px-4 py-1.5 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50">Next</button>
              </div>
            </>
          ) : (
            <>
              <FilterSection label="What have you built / worked on?">
                <textarea value={built} onChange={(e) => setBuilt(e.target.value)} rows={3}
                  placeholder="e.g. Built a campus marketplace MVP with Next.js + Supabase, 200 users in beta."
                  className="w-full resize-none rounded-lg border border-border bg-card px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </FilterSection>
              <FilterSection label="What specific outcome do you need?">
                <textarea value={outcome} onChange={(e) => setOutcome(e.target.value)} rows={3}
                  placeholder="e.g. Help me cut my SDE-1 resume to 1 page and sharpen the impact lines."
                  className="w-full resize-none rounded-lg border border-border bg-card px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </FilterSection>
              <FilterSection label="Your current status">
                <select value={status} onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-border bg-card px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30">
                  <option value="">Select status…</option>
                  <option>2nd / 3rd year — exploring</option>
                  <option>Pre-final year — internship hunt</option>
                  <option>Final year — placement prep</option>
                  <option>Already working — switching</option>
                </select>
              </FilterSection>
              <div className="flex justify-between pt-1">
                <button onClick={() => setStep(1)} className="rounded-full border border-border px-4 py-1.5 text-[13px] font-semibold text-foreground hover:bg-surface">Back</button>
                <button onClick={onSubmit} disabled={!canSubmit}
                  className="rounded-full bg-primary px-5 py-1.5 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50">
                  Submit (uses 1 credit)
                </button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   TAB 2 — WAR ROOMS
============================================================ */

function WarRoomsTab() {
  const active = WAR_ROOMS.filter((r) => !r.archived);
  const archived = WAR_ROOMS.filter((r) => r.archived);
  const [open, setOpen] = useState<WarRoom | null>(null);

  return (
    <div className="space-y-6">
      {/* Live banner */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-rose-500/10 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="relative inline-flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
            <span className="text-[13px] font-semibold text-foreground">Live Now</span>
            <span className="text-[13px] text-muted-foreground">· {active.length} active rooms · {active.reduce((s, r) => s + r.students, 0)} students inside</span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Refreshes every 30s</span>
        </div>
      </div>

      <SectionLabel icon={<Flame size={14} className="text-rose-500" />} label="Active Rooms" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {active.map((r) => <RoomCard key={r.id} r={r} onOpen={() => setOpen(r)} />)}
      </div>

      <SectionLabel icon={<Lock size={14} />} label="Archived Rooms" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {archived.map((r) => (
          <div key={r.id} className="rounded-2xl border border-border bg-surface p-4 opacity-80">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              <Lock size={12} /> Archived
            </div>
            <h4 className="mt-2 font-sans text-[14px] font-semibold text-foreground">{r.title}</h4>
            <p className="mt-1 text-[12px] text-muted-foreground">Led by {r.leadName}</p>
            <button className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-muted-foreground hover:text-foreground">
              View Archive <ChevronRight size={12} />
            </button>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {open && <RoomDrawer room={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </div>
  );
}

function SectionLabel({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <h3 className="font-display text-[20px] text-foreground">{label}</h3>
    </div>
  );
}

function RoomCard({ r, onOpen }: { r: WarRoom; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card-hover"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light font-mono text-[12px] font-bold text-[color:var(--primary-hover)]">
          {r.abbr}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-sans text-[15px] font-semibold text-foreground">{r.title}</h3>
          <p className="mt-0.5 text-[12.5px] text-muted-foreground">Led by <span className="font-semibold text-foreground">{r.leadName}</span> · {r.leadRole}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
          <Clock size={11} /> Closes in {r.closesInDays}d
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {r.tags.map((t) => <SkillChip key={t} label={t} />)}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <Stat n={r.students} label="students" />
        <Stat n={r.hosts}    label="alumni hosts" />
        <Stat n={r.resources} label="resources" />
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={onOpen} className="flex-1 rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">Join Room</button>
        <button onClick={onOpen} className="flex-1 rounded-full border border-border bg-card px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface">View Resources</button>
      </div>
    </motion.div>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div className="rounded-lg bg-surface px-2 py-1.5">
      <div className="font-display text-[16px] leading-none text-foreground">{n}</div>
      <div className="mt-0.5 text-[10.5px] text-muted-foreground">{label}</div>
    </div>
  );
}

function RoomDrawer({ room, onClose }: { room: WarRoom; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex justify-end bg-foreground/30 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.aside
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 340, damping: 36 }}
        className="flex h-full w-full max-w-md flex-col bg-card shadow-float"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-border-subtle p-5">
          <div>
            <h3 className="font-display text-[20px] leading-tight text-foreground">{room.title}</h3>
            <p className="text-[12.5px] text-muted-foreground">Led by {room.leadName} · {room.leadRole}</p>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-muted-foreground hover:bg-surface"><X size={16} /></button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="space-y-3 p-5">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">📌 Pinned Resources</div>
            <div className="space-y-2">
              {ROOM_RESOURCES.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2">
                  <div className="flex items-center gap-2 text-[13px] text-foreground">
                    <FileText size={14} className="text-muted-foreground" />
                    {r.title}
                  </div>
                  <button className="rounded-full p-1.5 text-muted-foreground hover:bg-card hover:text-foreground"><Download size={14} /></button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border-subtle p-5">
            <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">💬 AMA Feed</div>
            <div className="space-y-3">
              {ROOM_FEED.map((m) => (
                <div key={m.id} className="flex gap-2.5">
                  <UserAvatar name={m.from} size={32} />
                  <div className={cn("flex-1 rounded-2xl px-3 py-2 text-[13px]", m.host ? "bg-primary-light text-[color:var(--primary-hover)]" : "bg-surface text-foreground")}>
                    <div className="mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold">
                      <span className="text-foreground">{m.from}</span>
                      <span className="text-muted-foreground">· {m.role}</span>
                    </div>
                    <div className="leading-relaxed">{m.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border-subtle bg-card p-4">
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2">
            <input disabled placeholder="Ask the room a question…" className="flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none" />
            <button disabled className="inline-flex items-center gap-1 rounded-full bg-primary/40 px-3 py-1.5 text-[12px] font-semibold text-primary-foreground">
              <Send size={12} /> Post
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">Join the room to post questions.</p>
        </div>
      </motion.aside>
    </motion.div>
  );
}

/* ============================================================
   TAB 3 — GIT-JOURNEY
============================================================ */

function JourneyTab() {
  const [forked, setForked] = useState<Set<string>>(new Set());
  const [confirm, setConfirm] = useState<Journey | null>(null);
  const [preview, setPreview] = useState<Journey | null>(null);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary"><GitBranch size={18} /></div>
          <div>
            <h3 className="font-display text-[18px] leading-tight text-foreground">Fork a senior's path</h3>
            <p className="text-[13px] text-muted-foreground">Real journeys, milestone-by-milestone. Fork one to track on your dashboard.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {JOURNEYS.map((j) => {
          const isForked = forked.has(j.id);
          return (
            <motion.div
              key={j.id}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card-hover"
            >
              <div className="flex items-start gap-3">
                <UserAvatar name={j.name} size={40} />
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-foreground">{j.name}</div>
                  <div className="text-[12px] text-muted-foreground">Batch {j.batch} · {j.role} @ {j.company}</div>
                </div>
              </div>

              <h3 className="mt-3 font-display text-[20px] leading-tight text-foreground">{j.title}</h3>

              {/* Mini timeline */}
              <div className="mt-4 flex items-center">
                {j.phases.map((p, i) => (
                  <div key={p} className="flex flex-1 items-center">
                    <div className="flex flex-col items-center">
                      <div className={cn("flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-bold",
                        i === j.phases.length - 1 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground")}>
                        {i + 1}
                      </div>
                      <span className="mt-1 max-w-[68px] truncate text-center text-[10px] text-muted-foreground">{p}</span>
                    </div>
                    {i < j.phases.length - 1 && <div className="mx-1 h-px flex-1 bg-border" />}
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {j.skills.map((s) => <SkillChip key={s} label={s} />)}
              </div>

              <div className="mt-3 text-[12px] text-muted-foreground">
                <GitFork size={12} className="-mt-0.5 mr-1 inline" />
                Forked by <span className="font-semibold text-foreground">{j.forks}</span> students · Duration: {j.duration}
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setConfirm(j)}
                  disabled={isForked}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60"
                >
                  <GitFork size={13} /> {isForked ? "Forked" : "Fork This Journey"}
                </button>
                <button onClick={() => setPreview(j)} className="rounded-full border border-border bg-card px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface">Preview</button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {confirm && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={() => setConfirm(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm">
            <motion.div initial={{ y:20, scale:.96, opacity:0 }} animate={{ y:0, scale:1, opacity:1 }} exit={{ y:10, opacity:0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-float">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary"><GitFork size={18} /></div>
              <h3 className="mt-3 font-display text-[22px] leading-tight text-foreground">Fork "{confirm.title}"?</h3>
              <p className="mt-1 text-[13.5px] text-muted-foreground">All milestones, goals, and resources will be added to your dashboard. You can edit them anytime.</p>
              <div className="mt-5 flex justify-end gap-2">
                <button onClick={() => setConfirm(null)} className="rounded-full border border-border px-4 py-1.5 text-[13px] font-semibold text-foreground hover:bg-surface">Cancel</button>
                <button onClick={() => {
                  setForked(new Set([...forked, confirm.id]));
                  setConfirm(null);
                  toast.success("Journey forked!", { description: "Track it on your dashboard." });
                }} className="rounded-full bg-primary px-5 py-1.5 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">
                  Fork journey
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {preview && <JourneyPreview j={preview} onClose={() => setPreview(null)} />}
      </AnimatePresence>
    </div>
  );
}

function JourneyPreview({ j, onClose }: { j: Journey; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-foreground/30 backdrop-blur-sm">
      <motion.aside initial={{ x:"100%" }} animate={{ x:0 }} exit={{ x:"100%" }}
        transition={{ type:"spring", stiffness:340, damping:36 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-card shadow-float">
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-border-subtle bg-card/95 p-5 backdrop-blur">
          <div>
            <div className="text-[12px] text-muted-foreground">{j.name} · Batch {j.batch}</div>
            <h3 className="font-display text-[22px] leading-tight text-foreground">{j.title}</h3>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-muted-foreground hover:bg-surface"><X size={16} /></button>
        </div>
        <ol className="relative space-y-5 px-6 py-6">
          <div className="absolute bottom-6 left-[34px] top-6 w-px bg-border" />
          {j.milestones.map((m, i) => (
            <li key={i} className="relative pl-8">
              <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 size={14} />
              </span>
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{m.phase}</div>
                <div className="mt-1 text-[14px] font-semibold text-foreground">{m.goal}</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.resources.map((r) => (
                    <span key={r} className="inline-flex items-center rounded-full bg-card px-2 py-0.5 text-[11px] text-foreground ring-1 ring-border">{r}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </motion.aside>
    </motion.div>
  );
}

/* ============================================================
   TAB 4 — BOUNTIES (Showstopper)
============================================================ */

const CATEGORIES: ("All" | BountyCategory)[] = ["All", "Design", "Development", "Documentation", "Data"];

type PeerReview = { id: string; anonId: string; category: BountyCategory; rating: number; reviewed: boolean; rubric: { correctness: boolean; creativity: boolean; completeness: boolean } };

function BountiesTab({ credits }: { credits: number }) {
  const [filter, setFilter] = useState<"All" | BountyCategory>("All");
  const [submitFor, setSubmitFor] = useState<Bounty | null>(null);
  const [reviews, setReviews] = useState<PeerReview[]>([
    { id: "pr1", anonId: "Submission #A47", category: "Design",      rating: 0, reviewed: false, rubric: { correctness: false, creativity: false, completeness: false } },
    { id: "pr2", anonId: "Submission #C19", category: "Development", rating: 0, reviewed: false, rubric: { correctness: false, creativity: false, completeness: false } },
  ]);

  const visible = BOUNTIES.filter((b) => filter === "All" || b.category === filter);
  const closingSoon = BOUNTIES.filter((b) => b.daysLeft <= 2).length;
  const pending = reviews.filter((r) => !r.reviewed).length;

  return (
    <div className="space-y-6">
      {/* Hero stats */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-cool p-[1px] shadow-card-hover">
        <div className="relative overflow-hidden rounded-[calc(theme(borderRadius.3xl)-1px)] bg-card p-6">
          <div className="pointer-events-none absolute inset-0 bg-mesh-light opacity-60" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 animate-hero-glow rounded-full bg-violet-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 animate-hero-glow rounded-full bg-sky-400/25 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-5 md:grid-cols-[1fr_auto]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground backdrop-blur">
                <Trophy size={11} className="text-amber-500" /> Bounty Board
              </div>
              <h2 className="mt-3 font-display text-[28px] leading-[1.1] text-foreground md:text-[34px]">
                Ship work. Earn referrals. <span className="text-gradient-cool">Climb the board.</span>
              </h2>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <HeroStat icon={<Trophy size={13} className="text-amber-500" />} label={`${BOUNTIES.length} Open Bounties`} />
                <HeroStat icon={<Flame size={13} className="text-rose-500" />} label={`${closingSoon} Closing Soon`} accent />
                <HeroStat icon={<Zap size={13} className="text-violet-500" />} label="89 Submissions This Week" />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary"><Sparkles size={18} /></div>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Your Credits</div>
                <div className="font-display text-[22px] leading-none text-foreground">{credits}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Peer review banner */}
      {pending > 0 ? (
        <PeerReviewPanel reviews={reviews} setReviews={setReviews} />
      ) : (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] font-semibold text-emerald-800">
          <CheckCircle2 size={16} /> All reviews complete! Your submission is now in the queue.
        </div>
      )}

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-all",
                active
                  ? "border-foreground bg-foreground text-background shadow-soft"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Bounty grid */}
      <motion.div
        layout
        initial="hidden" animate="show"
        variants={{ hidden:{}, show:{ transition:{ staggerChildren: 0.05 }}}}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <AnimatePresence>
          {visible.map((b) => <BountyCard key={b.id} b={b} onSubmit={() => setSubmitFor(b)} />)}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {submitFor && <SubmitWorkModal bounty={submitFor} onClose={() => setSubmitFor(null)} />}
      </AnimatePresence>
    </div>
  );
}

function HeroStat({ icon, label, accent }: { icon: React.ReactNode; label: string; accent?: boolean }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold backdrop-blur",
      accent ? "border-rose-200 bg-rose-50 text-rose-700 animate-blink" : "border-border bg-card/80 text-foreground",
    )}>
      {icon}{label}
    </span>
  );
}

function BountyCard({ b, onSubmit }: { b: Bounty; onSubmit: () => void }) {
  const meta = CATEGORY_META[b.category];
  const Icon = meta.icon;
  const urgency = b.daysLeft <= 2 ? "border-rose-200 bg-rose-50 text-rose-700"
                : b.daysLeft <= 5 ? "border-amber-200 bg-amber-50 text-amber-700"
                                  : "border-border bg-surface text-muted-foreground";

  return (
    <motion.article
      layout
      variants={{ hidden:{ opacity:0, y:14 }, show:{ opacity:1, y:0 }}}
      exit={{ opacity:0, y:-6 }}
      whileHover={{ y: -4 }}
      transition={{ type:"spring", stiffness: 280, damping: 24 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-l-[3px] border-border bg-card p-5 transition-shadow hover:shadow-card-hover",
        meta.border,
      )}
    >
      {/* Top: poster */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <UserAvatar name={b.postedBy} size={26} />
          <div className="text-[11.5px] text-muted-foreground">
            <span className="font-semibold text-foreground">{b.postedBy}</span> · {b.postedRole}
          </div>
        </div>
        <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide", meta.chipBg, meta.chipText)}>
          <Icon size={10} /> {b.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-3 font-display text-[20px] leading-tight text-foreground">{b.title}</h3>
      <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted-foreground">{b.description}</p>

      {/* Status row */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold", urgency)}>
          <Clock size={11} /> {b.daysLeft === 0 ? "Closes today" : `${b.daysLeft} day${b.daysLeft===1?"":"s"} left`}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] font-semibold text-foreground">
          <Users size={11} /> {b.submissions} Submissions · {b.status}
        </span>
      </div>

      {/* Reward shelf */}
      <div className="mt-4 overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border-subtle px-3 py-1.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Reward Shelf</span>
          <Trophy size={11} className="text-amber-500" />
        </div>
        <ul className="divide-y divide-border-subtle">
          {b.rewards.map((r) => <RewardRow key={r.tier} tier={r.tier} label={r.label} />)}
        </ul>
      </div>

      {/* Footer actions */}
      <div className="mt-4 flex gap-2">
        <button onClick={onSubmit} className="flex-1 rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover">
          Submit Work
        </button>
        <button className="flex-1 rounded-full border border-border bg-card px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface">
          View Brief
        </button>
      </div>
    </motion.article>
  );
}

function RewardRow({ tier, label }: { tier: "gold" | "silver" | "bronze"; label: string }) {
  const meta = tier === "gold"
    ? { icon: <Trophy size={13} />, bg: "bg-gradient-to-r from-amber-100 via-amber-50 to-transparent", chipBg: "bg-amber-200/70 text-amber-900", IconBg: "bg-amber-400/90 text-white" }
    : tier === "silver"
    ? { icon: <Award size={13} />,  bg: "bg-gradient-to-r from-slate-200/70 via-slate-100 to-transparent", chipBg: "bg-slate-300/60 text-slate-800", IconBg: "bg-slate-400 text-white" }
    : { icon: <Medal size={13} />,  bg: "bg-gradient-to-r from-orange-100 via-orange-50 to-transparent", chipBg: "bg-orange-200/70 text-orange-900", IconBg: "bg-orange-400 text-white" };
  const label1 = tier.charAt(0).toUpperCase() + tier.slice(1);

  return (
    <li className={cn("flex items-center gap-2.5 px-3 py-2", meta.bg)}>
      <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-soft", meta.IconBg)}>{meta.icon}</span>
      <div className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">{label}</div>
      <span className={cn("rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider", meta.chipBg)}>{label1}</span>
    </li>
  );
}

function SubmitWorkModal({ bounty, onClose }: { bounty: Bounty; onClose: () => void }) {
  const [url, setUrl] = useState("");
  const [desc, setDesc] = useState("");
  const [agreed, setAgreed] = useState(false);
  const canSubmit = url.trim() && desc.trim() && agreed;

  return (
    <motion.div
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity:0, y:20, scale:.96 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:10 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-float"
      >
        <div className="flex items-start justify-between border-b border-border-subtle p-5">
          <div className="pr-4">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Submit Work</div>
            <h3 className="mt-1 font-display text-[22px] leading-tight text-foreground">{bounty.title}</h3>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-muted-foreground hover:bg-surface"><X size={16} /></button>
        </div>

        <div className="space-y-4 p-5">
          {/* Reward shelf reminder */}
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border-subtle px-3 py-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Rewards on the line</span>
              <Trophy size={11} className="text-amber-500" />
            </div>
            <ul className="divide-y divide-border-subtle">
              {bounty.rewards.map((r) => <RewardRow key={r.tier} tier={r.tier} label={r.label} />)}
            </ul>
          </div>

          <FilterSection label="Paste your submission link">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
              <ExternalLink size={14} className="text-muted-foreground" />
              <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://figma.com/file/… or https://github.com/…"
                className="flex-1 bg-transparent text-[13px] focus:outline-none" />
            </div>
          </FilterSection>

          <FilterSection label="Brief description of your approach">
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3}
              placeholder="Walk us through what you built, key decisions, and what you'd improve next."
              className="w-full resize-none rounded-lg border border-border bg-card px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </FilterSection>

          {/* Peer review agreement box */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-[13px] font-bold text-amber-900">
              <Zap size={14} /> How peer review works
            </div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-amber-900/90">
              Submit your work → Review 3 anonymous peer submissions → Top 5 rated solutions reach the alumni.
            </p>
            <label className="mt-3 flex cursor-pointer items-start gap-2 text-[12.5px] font-semibold text-amber-900">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-amber-400 accent-amber-600" />
              I understand and agree to peer review
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <button onClick={onClose} className="rounded-full border border-border px-4 py-1.5 text-[13px] font-semibold text-foreground hover:bg-surface">Cancel</button>
            <button
              disabled={!canSubmit}
              onClick={() => {
                onClose();
                toast.success("Submitted!", { description: "You'll receive 3 peer reviews to complete shortly." });
              }}
              className="rounded-full bg-primary px-5 py-1.5 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
            >
              Submit work
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PeerReviewPanel({ reviews, setReviews }: { reviews: PeerReview[]; setReviews: (r: PeerReview[]) => void }) {
  const pending = reviews.filter((r) => !r.reviewed).length;
  const total = reviews.length;

  const update = (id: string, patch: Partial<PeerReview>) => {
    setReviews(reviews.map((r) => r.id === id ? { ...r, ...patch } : r));
  };
  const toggleRubric = (id: string, key: keyof PeerReview["rubric"]) => {
    const r = reviews.find((x) => x.id === id)!;
    update(id, { rubric: { ...r.rubric, [key]: !r.rubric[key] } });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-amber-50/60 to-transparent p-[1px]">
      <div className="rounded-[calc(theme(borderRadius.2xl)-1px)] bg-amber-50/40 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13.5px] font-bold text-amber-900">
            <Clock size={15} /> Peer Reviews Pending ({pending} remaining of {total})
          </div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-900/70">Complete these to surface your submission</span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {reviews.map((r) => {
            const meta = CATEGORY_META[r.category];
            const Icon = meta.icon;
            const canSubmit = r.rating > 0 && !r.reviewed;
            return (
              <div key={r.id} className={cn("rounded-xl border bg-card p-3 transition-all", r.reviewed ? "border-emerald-300 opacity-80" : "border-border")}>
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[11px] font-bold text-foreground">{r.anonId}</div>
                  <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide", meta.chipBg, meta.chipText)}>
                    <Icon size={10} /> {r.category}
                  </span>
                </div>
                <a href="#" onClick={(e) => e.preventDefault()} className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-primary hover:text-primary-hover">
                  View Submission <ExternalLink size={11} />
                </a>

                <div className="mt-2 flex items-center gap-1">
                  {[1,2,3,4,5].map((n) => (
                    <button key={n} onClick={() => !r.reviewed && update(r.id, { rating: n })} disabled={r.reviewed}
                      className="p-0.5">
                      <Star size={16} className={cn(n <= r.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40")} />
                    </button>
                  ))}
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(["correctness","creativity","completeness"] as const).map((k) => (
                    <button key={k} onClick={() => !r.reviewed && toggleRubric(r.id, k)} disabled={r.reviewed}
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize transition-colors",
                        r.rubric[k] ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground",
                      )}>
                      {k}
                    </button>
                  ))}
                </div>

                <button
                  disabled={!canSubmit}
                  onClick={() => {
                    update(r.id, { reviewed: true });
                    toast.success("Review submitted", { description: "Thanks for keeping the bar high." });
                  }}
                  className={cn(
                    "mt-3 w-full rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors",
                    r.reviewed
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-foreground text-background hover:opacity-90 disabled:opacity-40",
                  )}
                >
                  {r.reviewed ? "✓ Review submitted" : "Submit Review"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
