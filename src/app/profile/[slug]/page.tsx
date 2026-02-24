import Image from "next/image";
import Link from "next/link";
import MobileBottomNav from "@/components/MobileBottomNav";
import { getOwnerBySlug, getPostsByOwner } from "@/lib/data";
import { notFound } from "next/navigation";

type ProfilePageProps = {
  params: { slug: string };
};

export default function ProfilePage({ params }: ProfilePageProps) {
  const owner = getOwnerBySlug(params.slug);

  if (!owner) {
    notFound();
  }

  const ownerPosts = getPostsByOwner(owner.id);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <div className="relative h-48 w-full">
          <Image
            src={owner.cover}
            alt={owner.name}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="flex flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-white">
              <Image
                src={owner.avatar}
                alt={owner.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">
                {owner.name}
              </h1>
              <p className="text-sm text-slate-500">{owner.location}</p>
              <p className="text-xs text-slate-500">
                {owner.rating}★ · {owner.reviews} reviews
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {owner.isWhatsAppEnabled ? (
              <Link
                href={`https://wa.me/${owner.whatsapp}`}
                className="rounded-full bg-[var(--color-secondary)] px-5 py-2 text-center text-sm font-semibold text-white"
              >
                WhatsApp this spa
              </Link>
            ) : (
              <span className="rounded-full border border-slate-200 px-5 py-2 text-center text-sm text-slate-500">
                WhatsApp disabled
              </span>
            )}
            <Link
              href="/feed"
              className="rounded-full border border-slate-200 px-5 py-2 text-center text-sm font-semibold text-slate-600"
            >
              Back to feed
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 md:grid-cols-[1fr_280px]">
        <div className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-slate-900">About</h2>
            <p className="mt-2 text-sm text-slate-600">{owner.bio}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {owner.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">Gallery</h3>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {ownerPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/post/${post.id}`}
                  className="relative h-32 overflow-hidden rounded-2xl"
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <aside className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
            <h3 className="text-sm font-semibold text-slate-900">
              Contact details
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>WhatsApp: {owner.whatsapp}</p>
              <p>Availability: Mon - Sat</p>
              <p>Response time: &lt; 1 hour</p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
            <h3 className="text-sm font-semibold text-slate-900">Engagement</h3>
            <p className="mt-3 text-sm text-slate-600">
              12 recent bookings · 4.9 average rating
            </p>
          </div>
        </aside>
      </section>
      <MobileBottomNav />
    </div>
  );
}
