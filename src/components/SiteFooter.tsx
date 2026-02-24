import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-900">SpaSphere</p>
          <p className="text-xs text-slate-500">
            Built for spa owners to showcase, engage, and grow.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/feed" className="hover:text-slate-900">
            Gallery Feed
          </Link>
          <Link href="/dashboard/owner" className="hover:text-slate-900">
            Owner Dashboard
          </Link>
          <Link href="/dashboard/admin" className="hover:text-slate-900">
            Admin Console
          </Link>
          <Link href="/auth" className="hover:text-slate-900">
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  );
}
