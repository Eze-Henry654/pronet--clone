import { Bell } from "lucide-react";
import { notifications, users } from "@/data/mockData";
import { timeAgo, cn } from "@/lib/utils";

export default function Notifications() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="font-display text-xl font-semibold text-navy-900 mb-4">Notifications</h1>
      {notifications.length === 0 ? (
        <div className="text-center py-16 text-navy-400">
          <Bell size={32} className="mx-auto mb-2" />
          <p>You're all caught up.</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {notifications.map((n) => {
            const actor = users.find((u) => u.id === n.actorId);
            return (
              <li
                key={n.id}
                className={cn(
                  "flex items-start gap-3 rounded-lg border border-navy-100 bg-white p-4",
                  !n.read && "bg-navy-50/60"
                )}
              >
                <img src={actor?.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="text-sm text-navy-900">
                    <span className="font-semibold">{actor?.name}</span> {n.message}
                  </p>
                  <p className="text-xs text-navy-400 mt-0.5">{timeAgo(n.createdAt)}</p>
                </div>
                {!n.read && <span className="h-2 w-2 rounded-full bg-gold-500 mt-1.5" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
