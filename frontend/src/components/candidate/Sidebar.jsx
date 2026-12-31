import { NavLink } from "react-router-dom";
import { Briefcase, LogOut } from "lucide-react";
import { NAV_ITEMS } from "./navConfig";

function NavItem({ item, onNavigate }) {
  const Icon = item.icon;

  if (!item.to) {
    return (
      <div
        aria-disabled="true"
        title="Coming soon"
        className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500"
      >
        <Icon size={18} />
        <span>{item.label}</span>
        <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Soon
        </span>
      </div>
    );
  }

  return (
    <NavLink
      to={item.to}
      end
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
          isActive
            ? "bg-blue-600 text-white shadow-md shadow-blue-900/30"
            : "text-slate-300 hover:bg-white/5 hover:text-white"
        }`
      }
    >
      <Icon size={18} />
      <span>{item.label}</span>
    </NavLink>
  );
}

export default function Sidebar({ onNavigate, onLogout }) {
  return (
    <div className="flex h-full flex-col bg-[#0b1a3a] text-slate-300">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
          <Briefcase size={18} />
        </span>
        <span className="leading-tight">
          <span className="block text-base font-semibold text-white">IT Job Finder</span>
          <span className="block text-xs text-slate-400">Jobs Near You</span>
        </span>
      </div>

      <nav aria-label="Candidate navigation" className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.label} item={item} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="border-t border-white/10 px-3 py-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}
