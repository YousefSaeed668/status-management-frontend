import StatusDisplay from "@/app/(dashboard)/_components/StatusDisplay";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
          Overview
        </p>
        <h2 className="text-3xl font-semibold tracking-normal text-slate-950">
          Status dashboard
        </h2>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          Monitor the current status and the automatic update process from one
          place.
        </p>
      </div>

      <StatusDisplay />
    </div>
  );
}
