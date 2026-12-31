import { Building2 } from "lucide-react";

// No job-listing API exists yet, so this section shows an honest empty state
// instead of sample jobs. Once a jobs endpoint exists, render job rows here.
export default function RecommendedJobs() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Recommended Jobs</h2>
          <p className="text-sm text-slate-500">Matches based on your skills and preferences</p>
        </div>
        <span
          aria-disabled="true"
          title="Coming soon"
          className="cursor-not-allowed whitespace-nowrap text-sm font-semibold text-slate-400"
        >
          See All Jobs
        </span>
      </div>

      <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm">
          <Building2 size={22} />
        </span>
        <p className="mt-4 font-semibold text-slate-800">No job listings yet</p>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Job postings aren&apos;t available in IT Job Finder yet. Recommended jobs will appear here
          once they are published.
        </p>
      </div>
    </section>
  );
}
