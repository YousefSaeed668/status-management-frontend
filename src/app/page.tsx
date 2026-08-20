import Header from "@/components/Header";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  LayoutDashboard,
  LogIn,
  OctagonAlert,
  Pause,
  Play,
  Radio,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-950">
      <Header maxWidthClassName="max-w-6xl" />

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Real-Time State Lifecycle Management
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Automate, monitor, and control your service state.
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            A state engine that cycles automatically through pending, accepted,
            and blocked with real-time Server-Sent Events (SSE) and manual
            override controls.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
            >
              <UserPlus className="h-4 w-4" />
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 text-sm font-medium text-slate-950 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
            >
              <LayoutDashboard className="h-4 w-4 text-slate-600" />
              Open Dashboard
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Interactive Preview
                </p>
                <h3 className="text-xl font-semibold text-slate-950">
                  Service State Overview
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  <Activity className="h-3.5 w-3.5" />
                  Live Scheduler Active
                </span>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  60s Interval
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-amber-100 p-2 text-amber-700">
                    <CircleDashed className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                    Step 1
                  </span>
                </div>
                <h4 className="mt-3 text-base font-semibold text-slate-950">
                  Pending
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Queued in system waiting for automatic evaluation.
                </p>
              </div>

              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-100 p-2 text-emerald-700">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                    Step 2
                  </span>
                </div>
                <h4 className="mt-3 text-base font-semibold text-slate-950">
                  Accepted
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Service operational and running smoothly.
                </p>
              </div>

              <div className="rounded-lg border border-red-200 bg-red-50/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-red-100 p-2 text-red-700">
                    <OctagonAlert className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-red-300 bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">
                    Step 3
                  </span>
                </div>
                <h4 className="mt-3 text-base font-semibold text-slate-950">
                  Blocked
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Temporarily halted or awaiting user action.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-slate-500" />
                <span>Automated continuous loop: Pending → Accepted → Blocked → Pending</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-slate-950">
                <Pause className="h-3.5 w-3.5 text-slate-600" />
                <span>Pausable at any time</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Core Capabilities
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Engineered for seamless state automation
            </h2>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              Everything you need to monitor automated status workflows with
              real-time synchronization and authenticated access.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-6 transition hover:border-slate-300 hover:bg-slate-50">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-950 shadow-2xs">
                <RefreshCw className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-950">
                Automated Transitions
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Background worker scheduler automatically advances the state cycle
                every minute without manual intervention.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-6 transition hover:border-slate-300 hover:bg-slate-50">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-950 shadow-2xs">
                <Radio className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-950">
                Live SSE Streaming
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Server-Sent Events push state updates instantaneously to your
                browser, keeping your dashboard in sync with zero polling.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-6 transition hover:border-slate-300 hover:bg-slate-50">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-950 shadow-2xs">
                <Play className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-950">
                Pause & Resume Controls
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Need to hold a specific state? Pause the automatic scheduler at any
                time, and resume when ready.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-6 transition hover:border-slate-300 hover:bg-slate-50">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-950 shadow-2xs">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-950">
                Protected Workspaces
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Per-user isolated status state protected by Next.js 16 network
                proxies and secure cookie sessions.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-6 transition hover:border-slate-300 hover:bg-slate-50">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-950 shadow-2xs">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-950">
                Visual State Indicators
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Clean, color-coded badges and icons ensure you always know the exact
                state of your service at a glance.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-6 transition hover:border-slate-300 hover:bg-slate-50">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-950 shadow-2xs">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-950">
                Unified Dashboard
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                A streamlined dashboard route group built to host all current and
                future status management features.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-950">
                Ready to manage your status service?
              </h3>
              <p className="max-w-xl text-sm leading-6 text-slate-600">
                Sign in or register a new account to view live status events and
                take control of the update scheduler.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-950 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
              >
                <LogIn className="h-4 w-4" />
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
              >
                <UserPlus className="h-4 w-4" />
                Create account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            Status Manager
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 sm:gap-6">
            <Link href="/" className="transition hover:text-slate-950">
              Home
            </Link>
            <Link href="/dashboard" className="transition hover:text-slate-950">
              Dashboard
            </Link>
            <Link href="/login" className="transition hover:text-slate-950">
              Log in
            </Link>
            <Link href="/register" className="transition hover:text-slate-950">
              Register
            </Link>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Status Manager. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
