import Link from "next/link";
import { platformSettings } from "@/lib/data";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Feed", href: "/feed" },
  { label: "Spa Owners", href: "/feed#owners" },
  { label: "Dashboard", href: "/dashboard/owner" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-sm font-semibold text-white shadow-card">
            SS
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-900">
              {platformSettings.logoText}
            </p>
            <p className="text-xs text-slate-500">{platformSettings.tagline}</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/auth"
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
