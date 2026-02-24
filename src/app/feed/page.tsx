import GalleryCard from "@/components/GalleryCard";
import MobileBottomNav from "@/components/MobileBottomNav";
import { posts, spaOwners } from "@/lib/data";

export default function FeedPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
      <div className="flex flex-col gap-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <h1 className="text-2xl font-semibold text-slate-900">Gallery Feed</h1>
          <p className="mt-2 text-sm text-slate-600">
            Discover spa moments, rituals, and transformations from top owners.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["All", "Facials", "Massage", "Head Spa", "Body", "Glow"].map(
              (filter) => (
                <span
                  key={filter}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-600"
                >
                  {filter}
                </span>
              )
            )}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1fr_280px]">
          <div className="space-y-4">
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
              {posts.map((post) => {
                const owner = spaOwners.find((item) => item.id === post.ownerId);
                return (
                  <GalleryCard
                    key={post.id}
                    post={post}
                    ownerName={owner?.name ?? "Spa Owner"}
                    ownerSlug={owner?.slug ?? ""}
                  />
                );
              })}
            </div>
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500 shadow-card">
              Load more spa moments
            </div>
          </div>
          <aside className="space-y-5" id="owners">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
              <h2 className="text-sm font-semibold text-slate-900">Top spa owners</h2>
              <div className="mt-4 space-y-4">
                {spaOwners.map((owner) => (
                  <div key={owner.id} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-200" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {owner.name}
                      </p>
                      <p className="text-xs text-slate-500">{owner.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
              <h2 className="text-sm font-semibold text-slate-900">
                Quick actions
              </h2>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p>✅ Save posts for later</p>
                <p>✅ Share to WhatsApp</p>
                <p>✅ Follow spa owners</p>
              </div>
            </div>
          </aside>
        </section>
      </div>
      <MobileBottomNav />
    </div>
  );
}
