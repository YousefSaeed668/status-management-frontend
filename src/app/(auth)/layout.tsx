import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-dvh bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100dvh-4rem)] w-full max-w-5xl items-center gap-10 lg:grid-cols-[1fr_28rem]">
        <section className="hidden lg:block">
          <div className="max-w-lg space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Status Manager
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-normal text-slate-950">
                Keep the status cycle under control.
              </h2>
              <p className="max-w-md text-base leading-7 text-slate-600">
                Sign in to view the current state and pause or resume automatic
                updates when needed.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="h-3 w-3 rounded-full bg-amber-500" />
              <div className="h-px flex-1 bg-slate-200" />
              <div className="h-3 w-3 rounded-full bg-emerald-500" />
              <div className="h-px flex-1 bg-slate-200" />
              <div className="h-3 w-3 rounded-full bg-red-500" />
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md">{children}</section>
      </div>
    </main>
  );
}
