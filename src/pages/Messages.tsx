import { useState } from "react";
import { Send } from "lucide-react";
import { users } from "@/data/mockData";
import { cn } from "@/lib/utils";

const threads = users
  .filter((u) => u.id !== "u1")
  .map((u, i) => ({
    user: u,
    lastMessage: i === 0 ? "Sounds good, let's connect this week." : "Thanks for reaching out!",
  }));

export default function Messages() {
  const [activeId, setActiveId] = useState(threads[0]?.user.id);
  const [draft, setDraft] = useState("");
  const active = threads.find((t) => t.user.id === activeId);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-[280px_1fr] h-[600px] rounded-lg border border-navy-100 bg-white overflow-hidden">
        <aside className="border-r border-navy-100 overflow-y-auto">
          <div className="p-3 border-b border-navy-100 font-semibold text-navy-900">Messaging</div>
          {threads.map((t) => (
            <button
              key={t.user.id}
              onClick={() => setActiveId(t.user.id)}
              className={cn(
                "flex w-full items-center gap-3 p-3 text-left hover:bg-navy-50 transition-colors",
                activeId === t.user.id && "bg-navy-50"
              )}
            >
              <img src={t.user.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-navy-900 truncate">{t.user.name}</p>
                <p className="text-xs text-navy-400 truncate">{t.lastMessage}</p>
              </div>
            </button>
          ))}
        </aside>

        <section className="flex flex-col">
          {active ? (
            <>
              <div className="flex items-center gap-3 border-b border-navy-100 p-3">
                <img src={active.user.avatarUrl} alt="" className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium text-navy-900">{active.user.name}</p>
                  <p className="text-xs text-navy-400">{active.user.headline}</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <div className="max-w-xs rounded-lg rounded-tl-none bg-navy-50 px-3 py-2 text-sm text-navy-900">
                  {active.lastMessage}
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-navy-100 p-3">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a message..."
                  className="flex-1 rounded-full border border-navy-100 px-4 py-2 text-sm outline-none focus:border-gold-400"
                />
                <button
                  onClick={() => setDraft("")}
                  aria-label="Send"
                  className="rounded-full bg-navy-700 p-2 text-white hover:bg-navy-600"
                >
                  <Send size={16} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-navy-400">Select a conversation</div>
          )}
        </section>
      </div>
    </div>
  );
}
