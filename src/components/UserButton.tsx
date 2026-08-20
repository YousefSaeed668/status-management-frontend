"use client";

import { ChevronDown, LayoutDashboard, LogOut, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import { logoutAction } from "@/app/(auth)/actions";

type UserButtonProps = {
  email: string;
  createdAt: string;
};

function getDisplayName(email: string) {
  return email.split("@")[0] || email;
}

function formatCreatedAt(createdAt: string) {
  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) {
    return "Unknown";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(date);
}

export default function UserButton({ email, createdAt }: UserButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const displayName = getDisplayName(email);
  const formattedCreatedAt = useMemo(
    () => formatCreatedAt(createdAt),
    [createdAt],
  );

  const isDashboard =
    pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  function handleLogout() {
    startTransition(async () => {
      await logoutAction();
      toast.success("You have been logged out.");
      router.replace("/login");
      router.refresh();
    });
  }

  return (
    <div className="relative">
      <button
        type="button"
        className="inline-flex h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700">
          <User aria-hidden="true" className="h-4 w-4" />
        </span>
        <span className="hidden max-w-32 truncate sm:inline">
          {displayName}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-slate-500 transition ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen ? (
        <div
          className="absolute right-0 top-13 z-20 w-64 rounded-lg border border-slate-200 bg-white p-2 shadow-sm"
          role="menu"
        >
          <div className="border-b border-slate-200 px-3 py-3">
            <p className="truncate text-sm font-medium text-slate-950">
              {displayName}
            </p>
            <p className="mt-1 truncate text-sm text-slate-600">{email}</p>
            <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-500">
              Created
            </p>
            <p className="mt-1 text-sm text-slate-700">{formattedCreatedAt}</p>
          </div>

          <div className="mt-1 space-y-1">
            {!isDashboard && (
              <Link
                href="/dashboard"
                className="inline-flex h-10 w-full items-center justify-start gap-2 rounded-md px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-300"
                role="menuitem"
                onClick={() => setIsOpen(false)}
              >
                <LayoutDashboard aria-hidden="true" className="h-4 w-4 text-slate-500" />
                Dashboard
              </Link>
            )}

            <button
              type="button"
              disabled={isPending}
              className="inline-flex h-10 w-full items-center justify-start gap-2 rounded-md px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-100"
              role="menuitem"
              onClick={handleLogout}
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              {isPending ? "Logging out…" : "Logout"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
