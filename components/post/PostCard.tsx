import Link from "next/link";
import { TagPill } from "@/components/ui/TagPill";
import type { PostListItem } from "@/lib/content";

export function PostCard({ post }: { post: PostListItem }) {
  return (
    <article className="border-b border-bg-muted py-6">
      <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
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

      <h2 className="mt-1 font-mono text-lg font-semibold text-accent-link">
        <Link href={post.url} className="hover:underline">
          {post.title}
        </Link>
      </h2>

      <p className="mt-1.5 text-sm text-text-muted line-clamp-2">
        {post.description}
      </p>

      {post.tldr && (
        <p className="mt-1 font-mono text-xs text-accent-success">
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
