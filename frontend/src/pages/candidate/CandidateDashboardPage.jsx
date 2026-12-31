import { Bell, Bookmark, CircleGauge, Send } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useCandidateDashboard } from "../../hooks/useCandidateDashboard";
import { getFirstName } from "../../utils/format";
import CandidateLayout from "../../components/candidate/CandidateLayout";
import WelcomeBanner from "../../components/candidate/WelcomeBanner";
import StatCard from "../../components/candidate/StatCard";
import RecommendedJobs from "../../components/candidate/RecommendedJobs";
import ProfileCard from "../../components/candidate/ProfileCard";
import MyApplications from "../../components/candidate/MyApplications";
import CareerCard from "../../components/candidate/CareerCard";
import DashboardSkeleton from "../../components/candidate/DashboardSkeleton";
import Alert from "../../components/Alert";

export default function CandidateDashboardPage() {
  const { user: authUser } = useAuth();
  const { data, loading, error, reload } = useCandidateDashboard();

  // Name and email come from the API (candidate's own record); the session email is the fallback.
  const name = data?.user?.fullName || "";
  const email = data?.user?.email || authUser?.email || "";
  const stats = data?.stats;

  return (
    <CandidateLayout name={name} email={email} unreadCount={stats?.unreadNotifications ?? null}>
      {loading && <DashboardSkeleton />}

      {!loading && error && (
        <div className="space-y-4">
          <Alert type="error">{error}</Alert>
          <button
            type="button"
            onClick={reload}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-6">
          <WelcomeBanner
            firstName={getFirstName(name) || email.split("@")[0]}
            subtitle="Find your next opportunity in the IT world."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={Send}
              label="Applied Jobs"
              value={stats.appliedJobs}
              hint="Jobs you have applied to"
              tone="blue"
            />
            <StatCard
              icon={Bookmark}
              label="Saved Jobs"
              value={stats.savedJobs}
              hint="Jobs you have saved"
              tone="violet"
            />
            <StatCard
              icon={Bell}
              label="Notifications"
              value={stats.unreadNotifications}
              hint="Unread notifications"
              tone="amber"
            />
            <StatCard
              icon={CircleGauge}
              label="Profile Strength"
              value={`${data.profile.percent}%`}
              hint={`${data.profile.completed} of ${data.profile.total} profile items complete`}
              tone="emerald"
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <div className="space-y-6 xl:col-span-2">
              <RecommendedJobs />
              <MyApplications />
            </div>
            <div className="space-y-6">
              <ProfileCard name={name} email={email} profile={data.profile} />
              <CareerCard />
            </div>
          </div>
        </div>
      )}
    </CandidateLayout>
  );
}
