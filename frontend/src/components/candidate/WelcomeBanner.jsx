import { MapPin, Search } from "lucide-react";

// Developer-themed illustration drawn inline (no external asset).
function DeveloperIllustration() {
  return (
    <svg viewBox="0 0 220 160" aria-hidden="true" className="h-full w-full">
      <rect x="40" y="28" width="140" height="92" rx="10" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
      <rect x="48" y="36" width="124" height="76" rx="6" fill="#0f172a" />
      <text x="56" y="56" fill="#93c5fd" fontSize="11" fontFamily="monospace">{"<Job />"}</text>
      <text x="56" y="72" fill="#c4b5fd" fontSize="11" fontFamily="monospace">{"const dev = 'you';"}</text>
      <text x="56" y="88" fill="#86efac" fontSize="11" fontFamily="monospace">{"apply(next);"}</text>
      <rect x="20" y="120" width="180" height="16" rx="8" fill="#3b82f6" />
      <rect x="84" y="136" width="52" height="8" rx="3" fill="#1d4ed8" />
      <circle cx="176" cy="46" r="10" fill="#facc15" opacity="0.9" />
      <path d="M170 40 L182 52 M182 40 L170 52" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function WelcomeBanner({ firstName, subtitle }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#0b1a3a] via-[#1e3a8a] to-blue-600 p-6 text-white shadow-lg sm:p-8">
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_260px]">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            {firstName ? `Welcome back, ${firstName}!` : "Welcome back!"}
          </h1>
          <p className="mt-1.5 text-sm text-blue-100 sm:text-base">{subtitle}</p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 grid gap-3 rounded-xl bg-white p-2 shadow-md sm:grid-cols-[1fr_auto_auto]"
          >
            <label className="relative flex-1">
              <span className="sr-only">Job title or skills</span>
              <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                disabled
                placeholder="Job title or skills"
                className="w-full rounded-lg bg-transparent py-2.5 pl-10 pr-3 text-sm text-slate-700 placeholder:text-slate-400 disabled:cursor-not-allowed"
              />
            </label>
            <label className="relative sm:w-52">
              <span className="sr-only">Location</span>
              <MapPin size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                disabled
                defaultValue=""
                className="w-full cursor-not-allowed appearance-none rounded-lg bg-transparent py-2.5 pl-10 pr-3 text-sm text-slate-500"
              >
                <option value="">Any location</option>
              </select>
            </label>
            <button
              type="submit"
              disabled
              title="Job search is coming soon"
              className="cursor-not-allowed rounded-lg bg-blue-600/60 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Search Jobs
            </button>
          </form>
          <p className="mt-2 text-xs text-blue-200">Job search will be available once job listings are added.</p>
        </div>

        <div className="hidden h-44 lg:block">
          <DeveloperIllustration />
        </div>
      </div>
    </section>
  );
}
