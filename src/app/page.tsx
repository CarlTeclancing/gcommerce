import Image from "next/image";
import Link from "next/link";
import { landingGallery, platformSettings, featuredPosts, spaOwners } from "@/lib/data";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/70 to-slate-950" />
        <div className="grid h-[120vh] grid-cols-3 gap-3 p-6 opacity-35 sm:grid-cols-4 md:grid-cols-5 gallery-pan">
          {landingGallery.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className="relative h-32 overflow-hidden rounded-2xl bg-slate-800/60 sm:h-40"
            >
              <Image
                src={image}
                alt="Spa gallery"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 20vw"
                priority={index < 4}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 pb-20 pt-16 sm:px-8">
        <section className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-wide">
            Mobile-first spa community
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient">{platformSettings.splashHeadline}</span>
          </h1>
          <p className="max-w-xl text-base text-slate-200 sm:text-lg">
            {platformSettings.splashSubheadline}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/feed"
              className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Explore gallery feed
            </Link>
            <Link
              href="/auth"
              className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Join as spa owner
            </Link>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <h2 className="text-lg font-semibold">Featured spa highlights</h2>
            <p className="text-sm text-slate-200">
              Trending rituals and signature treatments getting the most engagement.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {featuredPosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                >
                  <p className="text-xs text-slate-300">{post.createdAt}</p>
                  <p className="mt-2 text-base font-semibold text-white">
                    {post.title}
                  </p>
                  <p className="text-sm text-slate-300">{post.caption}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-lg font-semibold">Top spa owners</h3>
            <div className="mt-4 space-y-4">
              {spaOwners.slice(0, 4).map((owner) => (
                <div
                  key={owner.id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{owner.name}</p>
                    <p className="text-xs text-slate-300">{owner.location}</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                    {owner.rating}★
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
