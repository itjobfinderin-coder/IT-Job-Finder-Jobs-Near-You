// value: number | null. null means the backing data does not exist yet, shown as "Coming soon".
export default function StatCard({ icon: Icon, label, value, hint, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };
  const isUnavailable = value === null || value === undefined;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {isUnavailable ? <span className="text-xl font-semibold text-slate-400">—</span> : value}
          </p>
        </div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon size={22} />
        </span>
      </div>
      <p className="mt-3 text-xs text-slate-500">{isUnavailable ? "Coming soon" : hint}</p>
    </div>
  );
}
