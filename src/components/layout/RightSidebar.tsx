import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { suggestions } from "@/data/mockData";

export default function RightSidebar() {
  return (
    <aside className="hidden lg:block">
      <div className="rounded-lg border border-navy-100 bg-white p-4">
        <h3 className="font-semibold text-navy-900 mb-3">People you may know</h3>
        <ul className="space-y-3">
          {suggestions.map((user) => (
            <li key={user.id} className="flex items-center gap-3">
              <Link to={`/profile/${user.id}`}>
                <img src={user.avatarUrl} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/profile/${user.id}`} className="text-sm font-medium text-navy-900 hover:underline truncate block">
                  {user.name}
                </Link>
                <p className="text-xs text-navy-400 truncate">{user.headline}</p>
              </div>
              <button
                className="shrink-0 rounded-full border border-navy-400 p-1.5 text-navy-600 hover:border-gold-500 hover:text-gold-600 transition-colors"
                aria-label={`Connect with ${user.name}`}
              >
                <UserPlus size={14} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
