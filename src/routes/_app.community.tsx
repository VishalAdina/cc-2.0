import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Repeat2, Share2, Image as ImageIcon, Hash, Sparkles, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { communityPosts, type CommunityPost, currentUser, trendingTopics } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/community")({
  component: CommunityPage,
});

const FILTERS = ["For you", "Students", "Clubs", "Events"] as const;
const roleColors: Record<CommunityPost["role"], string> = {
  Student: "bg-primary-light text-primary",
  Club: "bg-emerald-50 text-emerald-700",
  Event: "bg-amber-50 text-amber-700",
  Alumni: "bg-violet-50 text-violet-700",
};

function CommunityPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("For you");
  const [draft, setDraft] = useState("");
  const [posts, setPosts] = useState<CommunityPost[]>(communityPosts);
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const filtered = posts.filter((p) => {
    if (filter === "For you") return true;
    if (filter === "Students") return p.role === "Student";
    if (filter === "Clubs") return p.role === "Club";
    if (filter === "Events") return p.role === "Event";
    return true;
  });

  const post = () => {
    if (!draft.trim()) return;
    const np: CommunityPost = {
      id: `cp${Date.now()}`,
      author: currentUser.name,
      handle: "@" + currentUser.name.toLowerCase().replace(/\s+/g, ""),
      role: "Student",
      time: "now",
      content: draft.trim(),
      likes: 0,
      comments: 0,
      reposts: 0,
    };
    setPosts([np, ...posts]);
    setDraft("");
  };

  const toggleLike = (id: string) => {
    const next = new Set(liked);
    if (next.has(id)) next.delete(id); else next.add(id);
    setLiked(next);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Community" subtitle="Updates, questions, and wins from across campus — a feed by students, for students." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          {/* Composer */}
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex gap-3">
              <UserAvatar name={currentUser.name} size={40} />
              <div className="flex-1">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="What's happening on campus?"
                  rows={2}
                  className="w-full resize-none bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-3">
                  <div className="flex items-center gap-1">
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-primary-light"><ImageIcon size={16}/></button>
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-primary-light"><Hash size={16}/></button>
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-primary-light"><Sparkles size={16}/></button>
                  </div>
                  <button
                    onClick={post}
                    disabled={!draft.trim()}
                    className="rounded-full bg-primary px-5 py-1.5 text-[13px] font-semibold text-primary-foreground transition-opacity hover:bg-primary-hover disabled:opacity-40"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="sticky top-16 z-10 -mx-1 flex gap-1 overflow-x-auto rounded-full border border-border bg-card/90 p-1 backdrop-blur no-scrollbar">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors",
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Feed */}
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {filtered.map((p) => {
                const isLiked = liked.has(p.id);
                return (
                  <motion.article
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
                  >
                    <div className="flex gap-3">
                      <UserAvatar name={p.author} size={42} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[13px]">
                          <span className="font-sans font-semibold text-foreground">{p.author}</span>
                          <span className="text-muted-foreground">{p.handle}</span>
                          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide", roleColors[p.role])}>{p.role}</span>
                          <span className="text-muted-foreground">· {p.time}</span>
                        </div>
                        <p className="mt-1.5 whitespace-pre-wrap text-[14.5px] leading-relaxed text-foreground">{p.content}</p>
                        {p.tag && <div className="mt-2 inline-block text-[13px] font-semibold text-primary">{p.tag}</div>}
                        <div className="mt-3 flex max-w-md items-center justify-between text-[12px] text-muted-foreground">
                          <button className="group inline-flex items-center gap-1.5 hover:text-primary">
                            <span className="rounded-full p-1.5 group-hover:bg-primary-light"><MessageCircle size={15}/></span>
                            {p.comments}
                          </button>
                          <button className="group inline-flex items-center gap-1.5 hover:text-emerald-600">
                            <span className="rounded-full p-1.5 group-hover:bg-emerald-50"><Repeat2 size={15}/></span>
                            {p.reposts}
                          </button>
                          <button onClick={() => toggleLike(p.id)} className={cn("group inline-flex items-center gap-1.5 hover:text-rose-500", isLiked && "text-rose-500")}>
                            <span className="rounded-full p-1.5 group-hover:bg-rose-50"><Heart size={15} fill={isLiked ? "currentColor" : "none"}/></span>
                            {p.likes + (isLiked ? 1 : 0)}
                          </button>
                          <button className="group inline-flex items-center gap-1.5 hover:text-primary">
                            <span className="rounded-full p-1.5 group-hover:bg-primary-light"><Share2 size={15}/></span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="hidden space-y-4 lg:block">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-muted-foreground">
              <TrendingUp size={14}/> Trending on campus
            </div>
            <ul className="mt-3 space-y-2">
              {trendingTopics.map((t, i) => (
                <li key={t} className="flex items-center justify-between rounded-lg p-2 transition-colors hover:bg-surface">
                  <div>
                    <div className="text-[11px] text-muted-foreground">#{i + 1} Trending</div>
                    <div className="font-sans text-[14px] font-semibold text-foreground">{t}</div>
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground">{120 - i * 14}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
