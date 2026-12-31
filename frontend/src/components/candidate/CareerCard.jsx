import { Rocket } from "lucide-react";

// Informational only: no premium or payment feature exists in the project.
export default function CareerCard() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-indigo-600 via-blue-600 to-sky-500 p-6 text-white shadow-lg">
      <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10" aria-hidden="true" />
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
        <Rocket size={22} />
      </span>
      <h2 className="mt-4 text-lg font-bold">Upgrade Your Career</h2>
      <p className="mt-1.5 text-sm text-blue-100">
        Keep your profile sharp and your skills current to open up better IT opportunities.
      </p>
      <button
        type="button"
        disabled
        title="Coming soon"
        className="mt-5 w-full cursor-not-allowed rounded-lg bg-white/20 px-4 py-2.5 text-sm font-semibold text-white"
      >
        Explore (coming soon)
      </button>
    </section>
  );
}
