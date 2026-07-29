import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";

export default function LeftSidebar() {
  const { profile } = useApp();

  return (
    <aside className="hidden lg:block">
      <div className="rounded-lg border border-navy-100 bg-white overflow-hidden">
        <div
          className="h-14 bg-navy-700"
          style={{
            backgroundImage: `url(${profile.coverUrl})`,
            backgroundSize: "cover",
          }}
        />
        <div className="px-4 pb-4 -mt-6">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="h-14 w-14 rounded-full border-2 border-white object-cover"
          />
          <Link
            to="/profile"
            className="block mt-2 font-semibold text-navy-900 hover:underline"
          >
            {profile.name}
          </Link>
          <p className="text-sm text-navy-400 mt-0.5">{profile.headline}</p>
          <div className="mt-3 pt-3 border-t border-navy-100 text-sm">
            <div className="flex justify-between text-navy-400">
              <span>Connections</span>
              <span className="font-semibold text-gold-600">
                {profile.connections}
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
