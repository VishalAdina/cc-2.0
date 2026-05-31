import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Rocket,
  Users,
  Calendar,
  BookOpen,
  MessageSquare,
  Trophy,
  UserPlus,
  Search,
  Link2,
  Layers,
  ChevronDown,
  Code,
  Share2,
  Briefcase,
  Image,
  Sparkles,
  ArrowRight,
  Star,
  Zap,
  Trophy as TrophyIcon,
  Code2,
} from "lucide-react";
import { Tilt3D } from "@/components/cc/Tilt3D";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusCollab — The campus platform for builders" },
      { name: "description", content: "Discover hackathons, freelance gigs, bootcamps, and teammates. CampusCollab is the all-in-one platform for engineering students to build, ship, and grow." },
      { property: "og:title", content: "CampusCollab — The campus platform for builders" },
      { property: "og:description", content: "Connect, collaborate, and create with students across your campus." },
    ],
  }),
  component: LandingPage,
});

/* ========== Cycling word (vertical flip) ========== */
function CyclingWord({ words, interval = 2500 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  // Reserve width for the longest word so layout never jumps
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");
  return (
    <span className="relative inline-grid h-[1.1em] overflow-hidden align-bottom leading-[1.1]">
      {/* Invisible sizer to reserve width of the widest word */}
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden>
        {longest}
      </span>
      <span className="relative col-start-1 row-start-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={words[i]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 top-0 inline-block whitespace-nowrap text-primary"
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

/* ========== Typewriter ========== */
function Typewriter({ lines }: { lines: string[] }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "hold" | "fading">("typing");

  useEffect(() => {
    if (phase === "typing") {
      if (text.length < lines[lineIdx].length) {
        const t = setTimeout(() => setText(lines[lineIdx].slice(0, text.length + 1)), 38);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("hold"), 1400);
        return () => clearTimeout(t);
      }
    }
    if (phase === "hold") {
      const t = setTimeout(() => setPhase("fading"), 400);
      return () => clearTimeout(t);
    }
    if (phase === "fading") {
      const t = setTimeout(() => {
        setText("");
        setLineIdx((i) => (i + 1) % lines.length);
        setPhase("typing");
      }, 500);
      return () => clearTimeout(t);
    }
  }, [text, phase, lineIdx, lines]);

  return (
    <motion.span
      animate={{ opacity: phase === "fading" ? 0 : 1, filter: phase === "fading" ? "blur(4px)" : "blur(0px)" }}
      transition={{ duration: 0.45 }}
      className="font-mono text-[14px] text-primary md:text-[15px]"
    >
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] -translate-y-[2px] animate-pulse bg-primary align-middle" />
    </motion.span>
  );
}

/* ========== Count up ========== */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !seen.current) {
          seen.current = true;
          const start = performance.now();
          const dur = 1200;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ========== Navbar (morphing) ========== */
function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0)",
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        boxShadow: scrolled ? "0 1px 16px rgba(0,0,0,0.08)" : "0 0 0 rgba(0,0,0,0)",
        height: scrolled ? 56 : 72,
      }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex items-center"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <motion.span
            animate={{ scale: scrolled ? 0.85 : 1 }}
            className="block h-3 w-3 rounded-full bg-primary"
          />
          <motion.span
            animate={{ fontSize: scrolled ? 15 : 18 }}
            className="font-sans font-bold tracking-tight text-foreground"
          >
            CampusCollab
          </motion.span>
        </Link>

        {/* Center: nav links OR shared search bar */}
        <div className="hidden items-center md:flex">
          <AnimatePresence mode="wait">
            {!scrolled ? (
              <motion.nav
                key="links"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-7 text-[15px] text-muted-foreground"
              >
                <a href="#features" className="transition-colors hover:text-foreground">Features</a>
                <a href="#how" className="transition-colors hover:text-foreground">How It Works</a>
                <a href="#community" className="transition-colors hover:text-foreground">Community</a>
                <a href="#about" className="transition-colors hover:text-foreground">About</a>
              </motion.nav>
            ) : (
              <motion.div
                key="search-slot"
                layoutId="globalSearch"
                className="flex h-9 w-[420px] items-center gap-2 rounded-full border border-border bg-surface px-4"
              >
                <Search size={16} className="text-muted-foreground" strokeWidth={1.75} />
                <span className="text-[13px] text-muted-foreground">Search opportunities, people, events…</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/home"
            className="hidden rounded-full px-4 py-2 text-[14px] font-semibold text-foreground transition-colors hover:bg-surface md:inline-flex"
          >
            Log In
          </Link>
          <Link
            to="/home"
            className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.header>
  );
}

/* ========== Orbiting badge ========== */
function OrbitBadge({
  icon: Icon,
  label,
  radius,
  duration,
  delay = 0,
  tone = "blue",
}: {
  icon: typeof Sparkles;
  label: string;
  radius: number;
  duration: number;
  delay?: number;
  tone?: "blue" | "violet" | "pink" | "cyan" | "amber";
}) {
  const toneMap: Record<string, string> = {
    blue: "bg-primary text-white",
    violet: "bg-[var(--accent-violet)] text-white",
    pink: "bg-[var(--accent-pink)] text-white",
    cyan: "bg-[var(--accent-cyan)] text-foreground",
    amber: "bg-[var(--accent-amber)] text-white",
  };
  return (
    <div
      className="animate-orbit absolute left-1/2 top-1/2"
      style={
        {
          "--orbit-r": `${radius}px`,
          "--orbit-d": `${duration}s`,
          animationDelay: `-${delay}s`,
        } as React.CSSProperties
      }
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold shadow-float ${toneMap[tone]}`}
        >
          <Icon size={13} strokeWidth={2.25} />
          {label}
        </div>
      </div>
    </div>
  );
}

/* ========== Magnetic CTA ========== */
function MagneticButton({
  children,
  to,
}: {
  children: React.ReactNode;
  to: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - r.left - r.width / 2) * 0.25);
        my.set((e.clientY - r.top - r.height / 2) * 0.25);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ x: mx, y: my }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="inline-block"
    >
      <Link
        to={to}
        className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-brand px-7 text-[15px] font-semibold text-white shadow-glow"
      >
        <span className="relative z-10">{children}</span>
        <ArrowRight size={16} strokeWidth={2.25} className="relative z-10 transition-transform group-hover:translate-x-1" />
        <span className="shimmer absolute inset-0 z-0 opacity-0 transition-opacity group-hover:opacity-60" />
      </Link>
    </motion.div>
  );
}

/* ========== Hero ========== */
function Hero() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 80]);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 pt-28">
      {/* Aurora mesh */}
      <div className="pointer-events-none absolute inset-0 bg-mesh-light animate-aurora" />
      {/* Soft grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-lines opacity-60"
        style={{
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      {/* Conic spotlight */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 opacity-[0.08]">
        <div className="conic-spin h-full w-full rounded-full blur-3xl" />
      </div>

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]"
      >
        {/* LEFT — Copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-light/60 px-3 py-1 font-sans text-[12px] font-semibold text-[color:var(--primary-hover)] backdrop-blur-sm"
          >
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Now live across 12+ campuses
          </motion.div>

          <h1
            className="font-display text-[58px] leading-[0.95] tracking-tight text-foreground md:text-[88px]"
            style={{ perspective: 1000 }}
          >
            {["Campus", "Collab"].map((word, i) => (
              <motion.span
                key={word}
                initial={{ rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  transformOrigin: "50% 100%",
                  transformStyle: "preserve-3d",
                  display: "block",
                }}
                className={i === 1 ? "text-gradient-brand" : ""}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 font-sans text-[18px] font-medium text-muted-foreground md:text-[22px]"
          >
            Connect.{" "}
            <CyclingWord words={["Collaborate", "Build", "Innovate", "Grow", "Lead"]} />
            . Create.
          </motion.div>

          <div className="mt-4 flex h-7 items-center justify-center lg:justify-start">
            <Typewriter
              lines={[
                "Find your next hackathon →",
                "Build your dream team →",
                "Discover campus bootcamps →",
                "Share your knowledge →",
              ]}
            />
          </div>

          {!scrolled && (
            <motion.div
              layoutId="globalSearch"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mx-auto mt-8 flex h-[52px] w-full max-w-[520px] items-center gap-2 rounded-full border-[1.5px] border-border bg-card/80 pl-5 pr-1.5 shadow-search backdrop-blur lg:mx-0"
            >
              <Search size={18} className="text-primary" strokeWidth={1.75} />
              <input
                className="flex-1 bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground focus:outline-none"
                placeholder="Search opportunities, people, events..."
              />
              <button className="rounded-full bg-gradient-brand px-5 py-2 text-[14px] font-semibold text-white transition-transform hover:scale-[1.02]">
                Explore
              </button>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <MagneticButton to="/home">Get Started — Free</MagneticButton>
            <a
              href="#how"
              className="inline-flex h-12 items-center justify-center rounded-full border-[1.5px] border-border bg-card/70 px-6 text-[15px] font-semibold text-foreground backdrop-blur transition-colors hover:bg-surface"
            >
              See How It Works
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-muted-foreground lg:justify-start"
          >
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 font-semibold text-foreground">4.9</span>
              <span>· 800+ reviews</span>
            </div>
            <span className="hidden h-3 w-px bg-border md:inline-block" />
            <div className="flex items-center gap-1.5">
              <Zap size={12} className="text-primary" /> Free forever for students
            </div>
          </motion.div>
        </div>

        {/* RIGHT — 3D orbit */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto hidden h-[520px] w-[520px] max-w-full lg:block"
        >
          <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
            <div className="animate-hero-glow absolute inset-6 rounded-full bg-gradient-brand opacity-30 blur-2xl" />
          </div>

          {[160, 220, 280].map((r) => (
            <div
              key={r}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/15"
              style={{ width: r * 2, height: r * 2 }}
            />
          ))}

          <Tilt3D
            intensity={14}
            className="animate-float absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative w-[240px] rounded-2xl border border-border bg-card/90 p-5 shadow-float backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-brand text-white">
                  <Code2 size={15} strokeWidth={2.25} />
                </span>
                <div className="min-w-0">
                  <div className="text-[12px] font-bold uppercase tracking-wide text-primary">
                    ML Hackathon
                  </div>
                  <div className="truncate text-[11px] text-muted-foreground">by Google DSC</div>
                </div>
              </div>
              <div className="mt-3 text-[13px] font-semibold text-foreground">
                Looking for ML + Frontend
              </div>
              <div className="mt-2 flex gap-1">
                {["TensorFlow", "React"].map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <button className="mt-4 w-full rounded-full bg-gradient-brand py-1.5 text-[12px] font-semibold text-white">
                Join Team
              </button>
            </div>
          </Tilt3D>

          <OrbitBadge icon={Sparkles} label="Hackathon" radius={220} duration={28} delay={0} tone="violet" />
          <OrbitBadge icon={TrophyIcon} label="+150 XP" radius={220} duration={28} delay={9} tone="amber" />
          <OrbitBadge icon={Users} label="Team Found" radius={220} duration={28} delay={18} tone="pink" />
          <OrbitBadge icon={Zap} label="New Bootcamp" radius={280} duration={36} delay={0} tone="cyan" />
          <OrbitBadge icon={Star} label="Top Profile" radius={280} duration={36} delay={14} tone="blue" />
          <OrbitBadge icon={Rocket} label="Apply Now" radius={160} duration={20} delay={5} tone="blue" />
        </motion.div>
      </motion.div>

      <motion.div style={{ opacity: heroOpacity }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown className="animate-bounce-down text-muted-foreground" size={28} strokeWidth={1.5} />
      </motion.div>
    </section>
  );
}

/* ========== Logo marquee ========== */
function LogoMarquee() {
  const logos = [
    "SRKR Engineering",
    "JNTU",
    "VIT",
    "IIT Hyderabad",
    "NIT Warangal",
    "BITS Pilani",
    "Google DSC",
    "Microsoft Learn",
    "AWS Cloud Club",
    "GitHub Campus",
  ];
  return (
    <section className="relative overflow-hidden border-y border-border-subtle bg-card py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-card to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-card to-transparent" />
      <div className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground/70">
        Trusted by students at
      </div>
      <div className="mt-5 flex w-max animate-marquee gap-12 pr-12">
        {[...logos, ...logos].map((l, i) => (
          <div
            key={i}
            className="shrink-0 font-display text-[22px] text-foreground/70 transition-colors hover:text-foreground"
          >
            {l}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ========== Social proof ========== */
function SocialProof() {
  const stats = [
    { value: 2000, suffix: "+", label: "Students" },
    { value: 12, suffix: "+", label: "Colleges" },
    { value: 500, suffix: "+", label: "Opportunities Posted" },
    { value: 98, suffix: "%", label: "Would Recommend" },
  ];
  return (
    <section className="border-y border-border-subtle bg-card">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4"
      >
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-mono text-[24px] font-bold text-foreground">
              <CountUp to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-[13px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

/* ========== Features ========== */
function Features() {
  const features = [
    { icon: Rocket, title: "Opportunities Hub", desc: "Discover hackathons, freelance gigs, startup ideas, and bootcamps — all in one place." },
    { icon: Users, title: "Team Collaboration", desc: "Find teammates who match your skill stack. Post TeamUPs and build together." },
    { icon: Calendar, title: "Events & Clubs", desc: "Browse upcoming campus events, workshops, and club activities." },
    { icon: BookOpen, title: "Resource Library", desc: "Access notes and materials uploaded by students and professors." },
    { icon: MessageSquare, title: "Community", desc: "Post updates, ask questions, celebrate wins. Your campus, connected." },
    { icon: Trophy, title: "Profile & Achievements", desc: "Build a verified campus portfolio that showcases your real work." },
  ];

  return (
    <section id="features" className="bg-off-white py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-3 font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-primary">Features</div>
            <h2 className="font-display text-[40px] leading-[1.1] text-foreground md:text-[48px]">
              Built for how students actually work
            </h2>
            <p className="mt-4 text-[17px] text-muted-foreground md:text-[18px]">
              From finding opportunities to shipping projects — CampusCollab has every tool you need.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f, i) => {
            const accents = [
              "from-primary to-[var(--accent-violet)]",
              "from-[var(--accent-violet)] to-[var(--accent-pink)]",
              "from-[var(--accent-cyan)] to-primary",
              "from-[var(--accent-amber)] to-[var(--accent-pink)]",
              "from-[var(--accent-emerald)] to-[var(--accent-cyan)]",
              "from-primary to-[var(--accent-cyan)]",
            ];
            return (
              <motion.div
                key={f.title}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="gradient-border group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-card-hover"
              >
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${accents[i]} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25`}
                />
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accents[i]} text-white shadow-glow`}
                >
                  <f.icon size={22} strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-sans text-[18px] font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{f.desc}</p>
                <div className="mt-5 flex items-center gap-1 text-[12px] font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight size={12} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ========== How it works ========== */
function HowItWorks() {
  const steps = [
    { n: "01", icon: UserPlus, title: "Create your profile", desc: "Add your skills, branch, year, and what you're looking for." },
    { n: "02", icon: Search, title: "Explore opportunities", desc: "Browse hackathons, bootcamps, freelance gigs, and startup ideas." },
    { n: "03", icon: Link2, title: "Connect with peers", desc: "Message, collaborate, and form teams with students who complement your skills." },
    { n: "04", icon: Layers, title: "Build and showcase", desc: "Ship projects, earn achievements, and grow your verified campus profile." },
  ];

  return (
    <section id="how" className="bg-card py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-[40px] leading-[1.1] text-foreground md:text-[48px]">
            From signup to shipping — in minutes.
          </h2>
        </motion.div>

        <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-5">
          {/* Dashed connector */}
          <div className="pointer-events-none absolute left-0 right-0 top-[88px] hidden md:block">
            <div className="mx-auto h-px w-[78%] border-t-2 border-dashed border-primary/25" />
          </div>

          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="pointer-events-none absolute -top-8 left-2 select-none font-mono text-[120px] font-bold leading-none text-primary/[0.06]">
                {s.n}
              </div>
              <div className="relative rounded-xl border border-border bg-card p-6 shadow-soft">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-light text-primary">
                  <s.icon size={22} strokeWidth={1.75} />
                </div>
                <span className="rounded-full bg-primary px-2 py-0.5 font-mono text-[10px] font-bold text-primary-foreground">
                  {s.n}
                </span>
                <h3 className="mt-3 font-sans text-[17px] font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========== Testimonials ========== */
function Testimonials() {
  const quotes = [
    {
      quote: "CampusCollab helped me find my hackathon team in 20 minutes. We ended up winning.",
      name: "Arjun K.",
      meta: "CSE 3rd Year · SRKR Engineering",
    },
    {
      quote: "The resource library alone is worth it. Got notes for every subject from seniors.",
      name: "Priya M.",
      meta: "ECE 2nd Year · JNTU",
    },
    {
      quote: "I found my first freelance client through the Opportunities Hub. Changed everything.",
      name: "Ravi T.",
      meta: "IT 4th Year · VIT",
    },
  ];

  return (
    <section id="community" className="bg-off-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-center font-display text-[36px] leading-[1.1] text-foreground md:text-[40px]"
        >
          What students are saying
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {quotes.map((q) => (
            <motion.figure
              key={q.name}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              className="relative rounded-xl border border-border bg-card p-7"
            >
              <div className="absolute left-5 top-2 select-none font-display text-[64px] leading-none text-primary-light">
                "
              </div>
              <blockquote className="relative pt-6 font-sans text-[16px] italic leading-[1.7] text-foreground">
                {q.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border-subtle pt-4">
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[13px] font-semibold text-primary-foreground"
                  aria-hidden
                >
                  {q.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <div className="text-[14px] font-semibold text-foreground">{q.name}</div>
                  <div className="text-[13px] text-muted-foreground">{q.meta}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ========== Final CTA ========== */
function FinalCTA() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy-dark py-28 md:py-32">
      {/* Aurora wash */}
      <div
        className="animate-aurora pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(at 20% 20%, rgba(66,133,244,0.35) 0px, transparent 50%), radial-gradient(at 80% 30%, rgba(139,92,246,0.35) 0px, transparent 50%), radial-gradient(at 60% 80%, rgba(244,114,182,0.30) 0px, transparent 55%)",
        }}
      />
      <div className="animate-drift pointer-events-none absolute inset-0 bg-grid-dots opacity-50" />
      {/* Floating orbs */}
      <div className="animate-float pointer-events-none absolute left-[10%] top-[20%] h-24 w-24 rounded-full bg-gradient-cool opacity-40 blur-2xl" />
      <div
        className="animate-float pointer-events-none absolute right-[12%] bottom-[18%] h-32 w-32 rounded-full bg-gradient-warm opacity-40 blur-2xl"
        style={{ animationDelay: "2s" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12px] font-semibold text-white/80 backdrop-blur">
          <Sparkles size={12} /> Ready when you are
        </div>
        <h2 className="font-display text-[44px] leading-[1.05] text-white md:text-[64px]">
          Start building your <span className="text-gradient-brand">campus network</span> today.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px] text-white/65 md:text-[18px]">
          Join thousands of students already discovering opportunities, building teams, and growing on CampusCollab.
        </p>
        <div className="mt-9 flex justify-center">
          <MagneticButton to="/home">Join CampusCollab — It's Free</MagneticButton>
        </div>
        <div className="mt-4 text-[13px] text-white/40">
          No credit card required · Free forever for students
        </div>
      </motion.div>
    </section>
  );
}

/* ========== Footer ========== */
function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-3 md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="block h-3 w-3 rounded-full bg-primary" />
            <span className="font-sans text-[16px] font-bold text-foreground">CampusCollab</span>
          </div>
          <p className="mt-2 text-[14px] text-muted-foreground">The campus platform for builders.</p>
        </div>
        <nav className="flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-[14px] text-muted-foreground md:justify-center">
          <a href="#about" className="hover:text-foreground">About</a>
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#community" className="hover:text-foreground">Community</a>
          <a href="#" className="hover:text-foreground">Contact</a>
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
        </nav>
        <div className="flex items-center gap-3 md:justify-end">
          {[Code, Share2, Briefcase, Image].map((Icon, i) => (
            <a key={i} href="#" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              <Icon size={16} strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border-subtle py-5 text-center text-[12px] text-muted-foreground">
        © 2025 CampusCollab. Built for students, by students.
      </div>
    </footer>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />
      <Hero />
      <LogoMarquee />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}
