import { redirect } from "next/navigation";
import MobileBottomNav from "@/components/MobileBottomNav";
import StatCard from "@/components/StatCard";
import { featuredPosts, spaOwners } from "@/lib/data";
import { updatePlatformBranding } from "@/app/actions";
import { getCurrentUserRole } from "@/lib/supabase/queries";

export default async function AdminDashboardPage() {
  const role = await getCurrentUserRole();

  if (!role) {
    redirect("/auth");
  }

  if (role !== "admin") {
    redirect("/feed");
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Admin console
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Platform overview
        </h1>
        <p className="text-sm text-slate-600">
          Moderate content, manage spa owners, and update branding.
        </p>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value="14.2k" helper="+6% this month" />
        <StatCard label="Spa owners" value="684" helper="+24 this week" />
        <StatCard label="Posts" value="8.3k" helper="+320 new" />
        <StatCard label="Reports" value="12" helper="Needs review" />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-slate-900">User management</h2>
          <div className="mt-4 space-y-3">
            {spaOwners.slice(0, 5).map((owner) => (
              <div
                key={owner.id}
                className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {owner.name}
                  </p>
                  <p className="text-xs text-slate-500">{owner.location}</p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">
                    Promote
                  </button>
                  <button className="rounded-full border border-rose-200 px-3 py-1 text-xs text-rose-600">
                    Suspend
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-slate-900">
              Platform branding
            </h2>
            <form action={updatePlatformBranding} className="mt-4 space-y-4">
              <label className="text-sm text-slate-600">
                Primary color
                <input
                  name="primaryColor"
                  defaultValue="#6d28d9"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                />
              </label>
              <label className="text-sm text-slate-600">
                Secondary color
                <input
                  name="secondaryColor"
                  defaultValue="#14b8a6"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white"
              >
                Update branding
              </button>
            </form>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-slate-900">
              Featured posts
            </h2>
            <div className="mt-4 space-y-3">
              {featuredPosts.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {post.title}
                  </p>
                  <p className="text-xs text-slate-500">{post.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <MobileBottomNav />
    </div>
  );
}
