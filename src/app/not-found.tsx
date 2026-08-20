import {
  ArrowRight,
  FileQuestion,
  Home,
  LayoutDashboard,
  LogIn,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

const availableRoutes = [
  {
    name: "Dashboard",
    path: "/dashboard",
    description: "Monitor status cycles and control automatic updates",
    icon: LayoutDashboard,
  },
  {
    name: "Home",
    path: "/",
    description: "Main application gateway and redirect hub",
    icon: Home,
  },
  {
    name: "Log In",
    path: "/login",
    description: "Access your account and manage services",
    icon: LogIn,
  },
  {
    name: "Register",
    path: "/register",
    description: "Set up a new account for status management",
    icon: UserPlus,
  },
];

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 py-12 text-slate-950 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl space-y-6">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
              <FileQuestion aria-hidden="true" className="h-3.5 w-3.5" />
              404 — Page Not Found
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Lost in the cycle?
            </h1>

            <p className="text-sm leading-6 text-slate-600">
              The page you are looking for doesn’t exist or has moved. Here are
              the available routes in the application:
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Available Routes
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {availableRoutes.map((route) => {
                const Icon = route.icon;
                return (
                  <Link
                    key={route.path}
                    href={route.path}
                    className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-4 transition hover:border-slate-300 hover:bg-slate-50 hover:shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-300"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white border border-slate-200 text-slate-700 shadow-2xs transition group-hover:border-slate-300 group-hover:text-slate-950">
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        </div>
                        <code className="rounded bg-white px-2 py-0.5 text-xs font-mono font-medium text-slate-600 border border-slate-200">
                          {route.path}
                        </code>
                      </div>

                      <div>
                        <h2 className="text-sm font-semibold text-slate-900 group-hover:text-slate-950">
                          {route.name}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {route.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-1 text-xs font-medium text-slate-950 transition group-hover:translate-x-0.5">
                      <span>Navigate</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <Link
              href="/dashboard"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
            >
              <LayoutDashboard aria-hidden="true" className="h-4 w-4" />
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
