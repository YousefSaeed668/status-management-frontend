import { Activity, Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 py-12 text-slate-950 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Status Manager
            </div>

            <div className="relative mt-6 flex h-14 w-14 items-center justify-center">
              <div className="absolute inset-0 rounded-xl bg-slate-100 animate-pulse" />
              <Loader2 className="relative h-7 w-7 animate-spin text-slate-950" />
            </div>

            <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">
              Loading workspace…
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Syncing state lifecycle engine and preparing your session.
            </p>

            <div className="mt-6 flex w-full items-center justify-center gap-2 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-1.5 rounded-full border border-amber-200/60 bg-amber-50/50 px-2.5 py-1 text-[11px] font-medium text-amber-700/70">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500/70" />
                Pending
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50/50 px-2.5 py-1 text-[11px] font-medium text-emerald-700/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/70" />
                Accepted
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-red-200/60 bg-red-50/50 px-2.5 py-1 text-[11px] font-medium text-red-700/70">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500/70" />
                Blocked
              </div>
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-2/5 animate-[pulse_1.5s_ease-in-out_infinite] rounded-full bg-slate-950" />
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500">
          Real-Time State Lifecycle Engine
        </p>
      </div>
    </div>
  );
}
