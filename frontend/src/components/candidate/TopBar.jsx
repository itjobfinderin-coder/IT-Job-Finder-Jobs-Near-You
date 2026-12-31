import { useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, LogOut, Menu, Search, Settings } from "lucide-react";
import { getInitials } from "../../utils/format";

function Avatar({ name, email, className = "" }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-indigo-600 font-semibold text-white ${className}`}
      aria-hidden="true"
    >
      {getInitials(name, email)}
    </span>
  );
}

export default function TopBar({ name, email, unreadCount, onOpenMenu, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const displayName = name || email;

  // Close the profile dropdown on outside click.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  const hasUnread = typeof unreadCount === "number" && unreadCount > 0;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={20} />
        </button>

        <label className="relative hidden max-w-xl flex-1 sm:block">
          <span className="sr-only">Search jobs</span>
          <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            disabled
            placeholder="Job search is coming soon"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-500 placeholder:text-slate-400 disabled:cursor-not-allowed"
          />
        </label>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label={
              hasUnread ? `Notifications, ${unreadCount} unread` : "Notifications"
            }
            title={unreadCount === null ? "Notifications coming soon" : "Notifications"}
            disabled={unreadCount === null}
            className="relative rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Bell size={20} />
            {hasUnread && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 transition hover:bg-slate-100"
            >
              <Avatar name={name} email={email} className="h-9 w-9 text-sm" />
              <span className="hidden max-w-[10rem] truncate text-sm font-medium text-slate-800 md:block">
                {displayName}
              </span>
              <ChevronDown size={16} className="hidden text-slate-500 md:block" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg"
              >
                <div className="border-b border-slate-100 px-4 py-2.5">
                  <p className="truncate text-sm font-semibold text-slate-900">{displayName}</p>
                  <p className="truncate text-xs text-slate-500">{email}</p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  disabled
                  title="Coming soon"
                  className="flex w-full cursor-not-allowed items-center gap-2.5 px-4 py-2.5 text-left text-sm text-slate-400"
                >
                  <Settings size={16} />
                  Profile Settings
                  <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide">Soon</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={onLogout}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
