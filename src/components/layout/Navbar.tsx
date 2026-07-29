import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  Bell,
  MessageSquare,
  Search,
  Briefcase,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/network", label: "Network", icon: Users },
  { to: "/jobs", label: "Jobs", icon: Briefcase },
  { to: "/messages", label: "Messages", icon: MessageSquare },
  { to: "/notifications", label: "Notifications", icon: Bell },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { profile } = useApp();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="font-display text-xl font-semibold text-navy-700">
            ProNet
          </span>
        </Link>

        <div className="hidden sm:flex flex-1 items-center gap-2 rounded-md bg-navy-50 px-3 py-1.5 max-w-xs">
          <Search size={16} className="text-navy-400" />
          <input
            placeholder="Search people, posts..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-navy-400"
          />
        </div>

        <nav className="ml-auto flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-md text-navy-400 hover:text-navy-700 transition-colors",
                  active && "text-navy-700",
                )}
              >
                <Icon size={20} strokeWidth={active ? 2.5 : 2} />
                <span className="hidden md:block text-[11px] font-medium">
                  {label}
                </span>
                {active && (
                  <span className="h-0.5 w-5 rounded-full bg-gold-500" />
                )}
              </Link>
            );
          })}
          <Link to="/profile" className="ml-2 shrink-0">
            {profile && (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="h-8 w-8 rounded-full object-cover border-2 border-transparent hover:border-gold-400 transition-colors"
              />
            )}
          </Link>
          <button
            onClick={handleLogout}
            aria-label="Log out"
            className="ml-1 flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-md text-navy-400 hover:text-red-600 transition-colors"
          >
            <LogOut size={18} />
          </button>
        </nav>
      </div>
    </header>
  );
}
