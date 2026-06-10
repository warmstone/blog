import Link from "next/link";
import { TagPill } from "@/components/ui/TagPill";
import type { PostListItem } from "@/lib/content";

export function PostCard({ post }: { post: PostListItem }) {
  return (
    <article className="rounded-xl px-4 py-7 transition-[background-color,box-shadow] duration-150 hover:bg-bg-surface hover:shadow-[0_12px_36px_rgba(0,0,0,0.18)] sm:px-5">
      <div className="flex items-center gap-2 text-[13px] text-text-muted">
        <time dateTime={post.date}>{post.date}</time>
        <span>·</span>
        <span>{post.readingTime} min read</span>
        {post.type === "pitfall" && (
          <>
            <span>·</span>
            <span className="text-accent-warning">⚠ pitfall</span>
          </>
        )}
      </div>

      <h2 className="mt-2 text-lg font-semibold leading-snug text-text-primary">
        <Link href={post.url} className="hover:text-accent-link hover:no-underline">
          {post.title}
        </Link>
      </h2>

      <p className="mt-1.5 text-sm text-text-muted line-clamp-2">
        {post.description}
      </p>

      {post.tldr && (
        <p className="mt-2 font-mono text-xs text-accent-success">
          TL;DR: {post.tldr}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <TagPill key={tag} tag={tag} />
        ))}
      </div>
    </article>
  );
}
