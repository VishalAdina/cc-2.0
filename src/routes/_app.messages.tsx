import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Search, MoreHorizontal, Paperclip, Send } from "lucide-react";
import { UserAvatar } from "@/components/cc/UserAvatar";
import { conversations, messagesSample } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/messages")({
  component: MessagesPage,
});

function MessagesPage() {
  const [activeId, setActiveId] = useState(conversations[0].id);
  const active = conversations.find((c) => c.id === activeId)!;

  return (
    <div className="-mx-5 -my-8 grid h-[calc(100vh-3.5rem)] grid-cols-[320px_1fr] overflow-hidden md:-mx-8">
      {/* Left list */}
      <aside className="flex flex-col border-r border-border-subtle bg-card">
        <div className="flex h-14 items-center justify-between border-b border-border-subtle px-4">
          <h2 className="font-sans text-[18px] font-semibold text-foreground">Messages</h2>
          <button className="rounded-full p-2 text-muted-foreground hover:bg-surface hover:text-foreground"><Pencil size={16} strokeWidth={1.75}/></button>
        </div>
        <div className="border-b border-border-subtle p-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <input className="h-9 w-full rounded-full border border-border-subtle bg-surface pl-8 pr-3 text-[13px] focus:outline-none" placeholder="Search conversations..."/>
          </div>
        </div>
        <ul className="flex-1 divide-y divide-border-subtle overflow-y-auto">
          {conversations.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setActiveId(c.id)}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors",
                  activeId === c.id ? "bg-primary-light" : "hover:bg-off-white",
                )}
              >
                <div className="relative">
                  <UserAvatar name={c.name} size={40}/>
                  {c.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-card"/>}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[14px] font-semibold text-foreground">{c.name}</span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{c.time}</span>
                  </div>
                  <div className="mt-0.5 truncate text-[13px] text-muted-foreground">{c.lastMessage}</div>
                </div>
                {c.unread > 0 && (
                  <span className="ml-1 inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">{c.unread}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Chat */}
      <section className="flex flex-col bg-off-white">
        <div className="flex h-14 items-center justify-between border-b border-border-subtle bg-card px-5">
          <div className="flex items-center gap-3">
            <UserAvatar name={active.name} size={36}/>
            <div>
              <div className="text-[14px] font-semibold text-foreground">{active.name}</div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> Online
              </div>
            </div>
          </div>
          <button className="rounded-full p-2 text-muted-foreground hover:bg-surface hover:text-foreground"><MoreHorizontal size={18}/></button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-6">
          {messagesSample.map((m, i) => (
            <div key={m.id} className={cn("flex gap-2", m.from === "me" ? "justify-end" : "justify-start")}>
              {m.from === "them" && <UserAvatar name={active.name} size={28}/>}
              <div className={cn(
                "max-w-[60%] px-4 py-2 text-[14px] leading-relaxed",
                m.from === "me"
                  ? "rounded-2xl rounded-tr-md bg-primary text-primary-foreground"
                  : "rounded-2xl rounded-tl-md bg-card text-foreground border border-border-subtle",
              )}>
                {m.text}
                <div className={cn("mt-1 text-[10px]", m.from === "me" ? "text-primary-foreground/70" : "text-muted-foreground")}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex h-14 items-center gap-2 border-t border-border-subtle bg-card px-4">
          <button className="rounded-full p-2 text-muted-foreground hover:bg-surface hover:text-foreground"><Paperclip size={18} strokeWidth={1.75}/></button>
          <input className="h-10 flex-1 rounded-full bg-surface px-4 text-[14px] focus:outline-none" placeholder="Type a message..."/>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary-hover"><Send size={16} strokeWidth={1.75}/></button>
        </div>
      </section>
    </div>
  );
}
