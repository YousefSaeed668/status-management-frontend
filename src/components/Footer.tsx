import { cookies } from "next/headers";
import Link from "next/link";

type FooterProps = {
  maxWidthClassName?: string;
};

export default async function Footer({
  maxWidthClassName = "max-w-6xl",
}: FooterProps) {
  const cookieStore = await cookies();
  const hasToken = Boolean(cookieStore.get("access_token")?.value);

  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div
        className={`mx-auto flex w-full ${maxWidthClassName} flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8`}
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          Status Manager
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 sm:gap-6"
        >
          <Link href="/" className="transition hover:text-slate-950">
            Home
          </Link>

          {hasToken ? (
            <Link href="/dashboard" className="transition hover:text-slate-950">
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="transition hover:text-slate-950">
                Log in
              </Link>
              <Link href="/register" className="transition hover:text-slate-950">
                Register
              </Link>
            </>
          )}
        </nav>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Status Manager. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
