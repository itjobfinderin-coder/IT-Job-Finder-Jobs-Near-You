import { ClipboardList } from "lucide-react";

// No application data model exists yet, so this shows an empty state rather than sample rows.
export default function MyApplications() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">My Applications</h2>
          <p className="text-sm text-slate-500">Your recently applied jobs</p>
        </div>
        <span
          aria-disabled="true"
          title="Coming soon"
          className="cursor-not-allowed whitespace-nowrap text-sm font-semibold text-slate-400"
        >
          View All
        </span>
      </div>

      <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-violet-600 shadow-sm">
          <ClipboardList size={22} />
        </span>
        <p className="mt-4 font-semibold text-slate-800">Application tracking is coming soon</p>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Jobs you apply to will be listed here with their current status.
        </p>
      </div>
    </section>
  );
}
