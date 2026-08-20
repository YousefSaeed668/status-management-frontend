import { getCurrentUser } from "@/app/(auth)/actions";
import UserButton from "@/components/UserButton";
import { LogIn, UserPlus } from "lucide-react";
import Link from "next/link";

export async function HeaderAuth() {
  const user = await getCurrentUser();

  if (user) {
    return <UserButton email={user.email} createdAt={user.createdAt} />;
  }

  return (
    <nav className="flex items-center gap-2 sm:gap-3">
      <Link
        href="/login"
        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-950 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
      >
        <LogIn className="h-4 w-4 text-slate-600" />
        <span>Log in</span>
      </Link>

      <Link
        href="/register"
        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-950 px-3 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300"
      >
        <UserPlus className="h-4 w-4" />
        <span>Register</span>
      </Link>
    </nav>
  );
}

export function HeaderAuthSkeleton() {
  return (
    <div className="flex items-center gap-2 animate-pulse">
      <div className="h-9 w-20 rounded-md bg-slate-200" />
      <div className="h-9 w-24 rounded-md bg-slate-200" />
    </div>
  );
}
