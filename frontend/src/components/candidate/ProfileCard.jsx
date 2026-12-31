import { CircleCheck, Circle, Pencil } from "lucide-react";
import { getInitials } from "../../utils/format";

// Profile data comes from the authenticated candidate's own record (GET /api/candidate/dashboard).
// The schema stores only the full name today, so headline, skills and photo show as pending.
export default function ProfileCard({ name, email, profile }) {
  const percent = profile?.percent ?? 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-indigo-600 text-xl font-semibold text-white">
          {getInitials(name, email)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-slate-900">{name || email}</p>
          <p className="text-sm text-slate-500">Add a professional headline (coming soon)</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">Profile completion</span>
          <span className="font-semibold text-blue-600">{percent}%</span>
        </div>
        <div
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Profile completion"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-blue-500 to-indigo-600 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>

        <ul className="mt-4 space-y-2">
          {(profile?.items || []).map((item) => (
            <li key={item.key} className="flex items-center gap-2 text-sm">
              {item.done ? (
                <CircleCheck size={16} className="text-emerald-500" />
              ) : (
                <Circle size={16} className="text-slate-300" />
              )}
              <span className={item.done ? "text-slate-700" : "text-slate-500"}>{item.label}</span>
              {!item.supported && <span className="text-xs text-slate-400">(coming soon)</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium text-slate-700">Skills</p>
        <p className="mt-1 text-sm text-slate-500">Skills aren&apos;t part of your profile yet.</p>
      </div>

      <button
        type="button"
        disabled
        title="Coming soon"
        className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-blue-600/60 px-4 py-2.5 text-sm font-semibold text-white"
      >
        <Pencil size={16} />
        Edit Profile
      </button>
    </section>
  );
}
