import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

// Shell for all candidate pages: desktop sidebar, slide-in mobile menu, top bar.
export default function CandidateLayout({ name, email, unreadCount, children }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <Sidebar onLogout={handleLogout} />
      </aside>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/60 transition-opacity lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 lg:hidden ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="absolute right-3 top-3">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>
        <Sidebar onNavigate={closeMenu} onLogout={handleLogout} />
      </aside>

      <div className="lg:pl-64">
        <TopBar
          name={name}
          email={email}
          unreadCount={unreadCount}
          onOpenMenu={() => setMenuOpen(true)}
          onLogout={handleLogout}
        />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
