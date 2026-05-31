import { createFileRoute } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { PageHeader } from "@/components/cc/PageHeader";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { leaderboard } from "@/lib/mockData";

export const Route = createFileRoute("/_app/leaderboard")({
  component: LeaderboardPage,
});

const extended = [
  ...leaderboard,
  { rank: 4, name: "Vishal Reddy", xp: 2120 },
  { rank: 5, name: "Karthik Naidu", xp: 1980 },
  { rank: 6, name: "Anika Sharma", xp: 1740 },
  { rank: 7, name: "Vivek Patel", xp: 1620 },
  { rank: 8, name: "Manasa Iyer", xp: 1480 },
  { rank: 9, name: "Aditya Rao", xp: 1310 },
  { rank: 10, name: "Pooja S.", xp: 1200 },
];

const podiumColors: Record<number, string> = { 1: "bg-amber-400", 2: "bg-zinc-400", 3: "bg-orange-600" };

function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Leaderboard" subtitle="Top contributors across CampusCollab — based on activity, contributions, and achievements." />

      {/* Podium */}
      <div className="grid grid-cols-3 items-end gap-3">
        {[2, 1, 3].map((r) => {
          const u = extended.find((e) => e.rank === r)!;
          const heights = { 1: "h-44", 2: "h-32", 3: "h-24" } as Record<number, string>;
          return (
            <div key={r} className="flex flex-col items-center gap-2">
              <UserAvatar name={u.name} size={r === 1 ? 64 : 52} />
              <div className="text-center">
                <div className="text-[13px] font-semibold text-foreground">{u.name}</div>
                <div className="font-mono text-[12px] text-muted-foreground">{u.xp} XP</div>
              </div>
              <div className={`w-full ${heights[r]} rounded-t-xl ${podiumColors[r]} flex items-start justify-center pt-3 text-card font-display text-[28px]`}>
                {r}
              </div>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <ul className="divide-y divide-border-subtle">
          {extended.map((u) => (
            <li key={u.rank} className="flex items-center gap-4 px-5 py-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-light font-mono text-[12px] font-bold text-primary">#{u.rank}</span>
              <UserAvatar name={u.name} size={36} />
              <div className="flex-1 truncate text-[14px] font-semibold text-foreground">{u.name}</div>
              <span className="font-mono text-[13px] font-bold text-foreground">{u.xp.toLocaleString()} XP</span>
              {u.rank <= 3 && <Trophy size={16} className="text-amber-500"/>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
