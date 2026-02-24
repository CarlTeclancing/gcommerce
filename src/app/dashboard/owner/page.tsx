import Link from "next/link";
import { redirect } from "next/navigation";
import MobileBottomNav from "@/components/MobileBottomNav";
import StatCard from "@/components/StatCard";
import UploadPostForm from "@/components/UploadPostForm";
import { featuredPosts, spaOwners } from "@/lib/data";
import { toggleWhatsApp, updateOwnerProfile } from "@/app/actions";
import { getCurrentUser, getCurrentUserRole } from "@/lib/supabase/queries";

export default async function OwnerDashboardPage() {
  const role = await getCurrentUserRole();
  const user = await getCurrentUser();

  if (!role || !user) {
    redirect("/auth");
  }

  if (role !== "spa_owner" && role !== "admin") {
    redirect("/feed");
  }

  const owner = spaOwners[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
      <section className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Spa owner dashboard
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Welcome back, {owner.name}
          </h1>
          <p className="text-sm text-slate-600">
            Track engagement, manage posts, and keep your profile fresh.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/feed"
            className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-600"
          >
            View feed
          </Link>
          <Link
            href="/profile/luxe-haven"
            className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white"
          >
            View public profile
          </Link>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total likes" value="2.4k" helper="+12% this week" />
        <StatCard label="Comments" value="436" helper="+8% this week" />
        <StatCard label="Profile visits" value="1.1k" helper="Last 7 days" />
        <StatCard label="Bookings" value="96" helper="From WhatsApp" />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-slate-900">Manage profile</h2>
          <p className="text-sm text-slate-600">
            Update your business name, services, and WhatsApp availability.
          </p>
          <form action={updateOwnerProfile} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm text-slate-600">
                Business name
                <input
                  name="businessName"
                  defaultValue={owner.name}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                />
              </label>
              <label className="text-sm text-slate-600">
                WhatsApp number
                <input
                  name="whatsapp"
                  defaultValue={owner.whatsapp}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                />
              </label>
            </div>
            <label className="text-sm text-slate-600">
              Bio
              <textarea
                name="bio"
                defaultValue={owner.bio}
                rows={3}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-[var(--color-primary)] px-6 py-2 text-sm font-semibold text-white"
            >
              Save profile
            </button>
          </form>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">
              Upload new post
            </h3>
            <p className="text-sm text-slate-600">
              Add a new image to your gallery feed.
            </p>
            <div className="mt-4">
              <UploadPostForm ownerId={user.id} />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">
              Recent gallery posts
            </h3>
            <div className="mt-4 space-y-3">
              {featuredPosts.slice(0, 4).map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {post.title}
                    </p>
                    <p className="text-xs text-slate-500">{post.createdAt}</p>
                  </div>
                  <span className="text-xs text-slate-500">{post.likes} likes</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">
              WhatsApp availability
            </h3>
            <p className="text-sm text-slate-600">
              Enable or disable direct chat for new clients.
            </p>
            <form action={toggleWhatsApp} className="mt-4 flex items-center gap-3">
              <input
                type="hidden"
                name="enabled"
                value={owner.isWhatsAppEnabled ? "false" : "true"}
              />
              <button
                type="submit"
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                {owner.isWhatsAppEnabled ? "Disable" : "Enable"} WhatsApp
              </button>
              <span className="text-xs text-slate-500">
                Current status: {owner.isWhatsAppEnabled ? "On" : "Off"}
              </span>
            </form>
          </div>
        </div>
      </section>
      <MobileBottomNav />
    </div>
  );
}
