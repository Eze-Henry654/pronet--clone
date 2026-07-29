import { Link } from "react-router-dom";
import { UserPlus, Check, X } from "lucide-react";
import { users, suggestions } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

export default function Network() {
  const { connectionRequests, acceptRequest, ignoreRequest } = useApp();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 space-y-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-navy-900 mb-3">
          Invitations{" "}
          {connectionRequests.length > 0 && `(${connectionRequests.length})`}
        </h1>
        {connectionRequests.length === 0 ? (
          <p className="text-sm text-navy-400">No pending invitations.</p>
        ) : (
          <ul className="space-y-3">
            {connectionRequests.map((req) => {
              const user = users.find((u) => u.id === req.userId);
              if (!user) return null;
              return (
                <li
                  key={req.id}
                  className="flex items-center gap-3 rounded-lg border border-navy-100 bg-white p-4"
                >
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-navy-900 truncate">
                      {user.name}
                    </p>
                    <p className="text-sm text-navy-400 truncate">
                      {user.headline}
                    </p>
                    <p className="text-xs text-navy-400 mt-0.5">
                      {req.mutualConnections} mutual connections
                    </p>
                  </div>
                  <button
                    onClick={() => acceptRequest(req.id)}
                    aria-label="Accept"
                    className="rounded-full bg-navy-700 p-2 text-white hover:bg-navy-600"
                  >
                    <Check size={16} />
                  </button>
                  <button
                    onClick={() => ignoreRequest(req.id)}
                    aria-label="Ignore"
                    className="rounded-full border border-navy-100 p-2 text-navy-400 hover:bg-navy-50"
                  >
                    <X size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div>
        <h2 className="font-display text-xl font-semibold text-navy-900 mb-3">
          People you may know
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {suggestions.map((user) => (
            <div
              key={user.id}
              className="flex items-center gap-3 rounded-lg border border-navy-100 bg-white p-4"
            >
              <Link to={`/profile/${user.id}`}>
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link
                  to={`/profile/${user.id}`}
                  className="font-medium text-navy-900 hover:underline truncate block"
                >
                  {user.name}
                </Link>
                <p className="text-sm text-navy-400 truncate">
                  {user.headline}
                </p>
              </div>
              <button
                aria-label={`Connect with ${user.name}`}
                className="rounded-full border border-navy-400 p-2 text-navy-600 hover:border-gold-500 hover:text-gold-600 transition-colors"
              >
                <UserPlus size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
