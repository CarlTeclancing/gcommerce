import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold text-slate-900">Page not found</h1>
      <p className="text-sm text-slate-600">
        The page you are looking for does not exist. Head back to the feed.
      </p>
      <Link
        href="/feed"
        className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
      >
        Go to gallery feed
      </Link>
    </div>
  );
}
