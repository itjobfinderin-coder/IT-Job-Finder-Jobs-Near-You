function Block({ className = "" }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200 ${className}`} />;
}

export default function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <Block className="h-36 rounded-2xl" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Block key={i} className="h-32 rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Block className="h-64 rounded-2xl" />
          <Block className="h-56 rounded-2xl" />
        </div>
        <div className="space-y-6">
          <Block className="h-80 rounded-2xl" />
          <Block className="h-48 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
