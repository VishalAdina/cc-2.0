import { useState } from "react";
import { Link, Outlet, createFileRoute, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Bell,
  ChevronLeft,
  House,
  Rocket,
  Calendar,
  Users,
  MessageSquare,
  Mail,
  GraduationCap,
  BookOpen,
  Map,
  Trophy,
  CheckSquare,
  Search,
  FlaskConical,

} from "lucide-react";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { currentUser } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

const NAV_GROUPS = [
  {
    label: "CORE",
    items: [
      { to: "/home", label: "Home", icon: House },
      { to: "/opportunities", label: "Opportunities", icon: Rocket },
      { to: "/events", label: "Events", icon: Calendar },
      { to: "/clubs", label: "Clubs", icon: Users },
      { to: "/learnlab", label: "LearnLab", icon: FlaskConical },

    ],
  },
  {
    label: "SOCIAL",
    items: [
      { to: "/community", label: "Community", icon: MessageSquare },
      { to: "/messages", label: "Messages", icon: Mail },
      { to: "/alumni", label: "Alumni", icon: GraduationCap },
    ],
  },
  {
    label: "RESOURCES",
    items: [
      { to: "/library", label: "Library", icon: BookOpen },
      { to: "/campus-map", label: "Campus Map", icon: Map },
    ],
  },
  {
    label: "MORE",
    items: [
      { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
      { to: "/attendance", label: "Attendance", icon: CheckSquare },
    ],
  },
] as const;

function AppNavbar() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border-subtle bg-card px-5">
      <Link to="/" className="flex items-center gap-2">
        <span className="block h-3 w-3 rounded-full bg-primary" />
        <span className="font-sans text-[15px] font-bold tracking-tight text-foreground">CampusCollab</span>
      </Link>

      <motion.div
        layoutId="globalSearch"
        className="hidden h-9 w-[400px] items-center gap-2 rounded-full border border-border bg-surface px-4 md:flex"
      >
        <Search size={16} className="text-muted-foreground" strokeWidth={1.75} />
        <input
          className="flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none"
          placeholder="Search..."
        />
      </motion.div>

      <div className="flex items-center gap-2">
        <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground">
          <Bell size={18} strokeWidth={1.75} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-card" />
        </button>
        <Link
          to="/messages"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
        >
          <MessageSquare size={18} strokeWidth={1.75} />
        </Link>
        <Link to="/profile/$id" params={{ id: "me" }} className="ml-1">
          <UserAvatar name={currentUser.name} size={32} />
        </Link>
      </div>
    </header>
  );
}

function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 flex-col border-r border-border-subtle bg-card md:flex"
      style={{ overflow: "hidden" }}
    >
      <nav className="flex-1 overflow-y-auto py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-5 px-3">
            {!collapsed && (
              <div className="mb-2 px-3 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground/70">
                {group.label}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname.startsWith(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "group relative flex h-10 items-center gap-3 rounded-lg px-3 text-[14px] transition-colors",
                        active
                          ? "bg-primary-light text-primary font-semibold"
                          : "text-muted-foreground hover:bg-off-white hover:text-foreground",
                        collapsed && "justify-center px-0",
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
                      )}
                      <item.icon size={18} strokeWidth={1.75} className="shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <button
        onClick={onToggle}
        className="m-3 inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border-subtle text-muted-foreground transition-colors hover:bg-off-white hover:text-foreground"
      >
        <motion.span animate={{ rotate: collapsed ? 180 : 0 }}>
          <ChevronLeft size={16} strokeWidth={1.75} />
        </motion.span>
        {!collapsed && <span className="text-[12px] font-semibold">Collapse</span>}
      </button>
    </motion.aside>
  );
}

function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="min-h-screen bg-off-white">
      <AppNavbar />
      <div className="flex">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
        <main className="min-w-0 flex-1 px-5 py-8 md:px-8">
          <div className="mx-auto w-full max-w-[1100px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
