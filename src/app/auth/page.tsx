import Link from "next/link";
import {
  requestMagicLink,
  signInWithPassword,
  signUpWithPassword,
} from "@/app/auth/actions";

export default function AuthPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pb-10 pt-6 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <h1 className="text-2xl font-semibold text-slate-900">
          Welcome to SpaSphere
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in to engage with spa owners or apply to become a featured spa.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-slate-900">Sign in</h2>
          <form action={signInWithPassword} className="mt-4 space-y-4">
            <label className="text-sm text-slate-600">
              Email
              <input
                type="email"
                placeholder="hello@spasphere.com"
                name="email"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              />
            </label>
            <label className="text-sm text-slate-600">
              Password
              <input
                type="password"
                placeholder="••••••••"
                name="password"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white"
            >
              Sign in
            </button>
          </form>
          <form action={requestMagicLink} className="mt-4 space-y-3">
            <label className="text-sm text-slate-600">
              Magic link email
              <input
                type="email"
                name="email"
                placeholder="hello@spasphere.com"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full border border-slate-200 px-6 py-2 text-sm font-semibold text-slate-700"
            >
              Send magic link
            </button>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-slate-900">Create account</h2>
          <form action={signUpWithPassword} className="mt-4 space-y-4">
            <label className="text-sm text-slate-600">
              Full name
              <input
                type="text"
                placeholder="Kemi Johnson"
                name="fullName"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              />
            </label>
            <label className="text-sm text-slate-600">
              Email
              <input
                type="email"
                placeholder="owner@spa.com"
                name="email"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              />
            </label>
            <label className="text-sm text-slate-600">
              Password
              <input
                type="password"
                placeholder="••••••••"
                name="password"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-[var(--color-primary)] px-6 py-2 text-sm font-semibold text-white"
            >
              Create account
            </button>
            <p className="text-xs text-slate-500">
              Spa owners can request approval in the dashboard after signing in.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
