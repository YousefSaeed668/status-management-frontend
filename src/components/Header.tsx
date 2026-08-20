import { Activity } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { HeaderAuth, HeaderAuthSkeleton } from "@/components/HeaderAuth";

type HeaderProps = {
  maxWidthClassName?: string;
};

export default function Header({
  maxWidthClassName = "max-w-5xl",
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div
        className={`mx-auto flex h-16 w-full ${maxWidthClassName} items-center justify-between px-4 sm:px-6 lg:px-8`}
      >
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-white shadow-xs">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Status Manager
            </p>
            <h1 className="text-sm font-bold tracking-tight text-slate-950">
              Lifecycle Engine
            </h1>
          </div>
        </Link>

        <Suspense fallback={<HeaderAuthSkeleton />}>
          <HeaderAuth />
        </Suspense>
      </div>
    </header>
  );
}
