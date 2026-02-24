import Image from "next/image";
import Link from "next/link";
import { Post } from "@/lib/types";
import { formatCount } from "@/lib/utils";

type GalleryCardProps = {
  post: Post;
  ownerName: string;
  ownerSlug: string;
};

export default function GalleryCard({ post, ownerName, ownerSlug }: GalleryCardProps) {
  return (
    <article className="mb-5 break-inside-avoid overflow-hidden rounded-3xl bg-white shadow-card">
      <Link href={`/post/${post.id}`} className="block">
        <div className="relative h-64 w-full">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </Link>
      <div className="flex flex-col gap-3 px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href={`/profile/${ownerSlug}`} className="text-sm font-semibold">
            {ownerName}
          </Link>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
            {post.createdAt}
          </span>
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-900">{post.title}</h3>
          <p className="text-sm text-slate-600">{post.caption}</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span>❤️ {formatCount(post.likes)}</span>
          <span>💬 {formatCount(post.comments)}</span>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-[11px]">
            {post.tags[0]}
          </span>
        </div>
      </div>
    </article>
  );
}
