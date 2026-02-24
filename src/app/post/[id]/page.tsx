import Image from "next/image";
import Link from "next/link";
import MobileBottomNav from "@/components/MobileBottomNav";
import { getCommentsByPost, getOwnerById, getPostById } from "@/lib/data";
import { notFound } from "next/navigation";

type PostDetailPageProps = {
  params: { id: string };
};

export default function PostDetailPage({ params }: PostDetailPageProps) {
  const post = getPostById(params.id);

  if (!post) {
    notFound();
  }

  const owner = getOwnerById(post.ownerId);
  const postComments = getCommentsByPost(post.id);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-10 sm:px-6">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <div className="relative h-72 w-full">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="flex flex-col gap-6 px-6 py-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-slate-500">{post.createdAt}</p>
            <h1 className="text-2xl font-semibold text-slate-900">{post.title}</h1>
            <p className="text-sm text-slate-600">{post.caption}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span>❤️ {post.likes} likes</span>
            <span>💬 {post.comments} comments</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
          {owner ? (
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {owner.name}
                </p>
                <p className="text-xs text-slate-500">{owner.location}</p>
              </div>
              <Link
                href={`/profile/${owner.slug}`}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                View profile
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-lg font-semibold text-slate-900">Comments</h2>
        <div className="mt-4 space-y-4">
          {postComments.map((comment) => (
            <div key={comment.id} className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">
                {comment.user}
              </p>
              <p className="text-sm text-slate-600">{comment.message}</p>
              <p className="mt-2 text-xs text-slate-400">{comment.createdAt}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
            Sign in to comment and engage with spa owners.
          </div>
        </div>
      </section>
      <MobileBottomNav />
    </div>
  );
}
