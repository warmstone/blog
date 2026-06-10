import Link from "next/link";
import { PostCard } from "./PostCard";
import type { PostListItem } from "@/lib/content";

interface PostFooterProps {
  related: PostListItem[];
  newer: PostListItem | null;
  older: PostListItem | null;
}

export function PostFooter({ related, newer, older }: PostFooterProps) {
  return (
    <footer className="mt-16 border-t border-white/[0.06] pt-10">
      {/* Newer / Older navigation */}
      {(newer || older) && (
        <nav
          className="mb-10 flex flex-col gap-2 sm:flex-row sm:justify-between"
          aria-label="Post navigation"
        >
          {newer ? (
            <Link
              href={newer.url}
              className="group text-sm text-text-muted hover:text-accent-link"
            >
              ← Newer:{" "}
              <span className="font-medium text-text-body group-hover:text-accent-link">
                {newer.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link
              href={older.url}
              className="group text-sm text-text-muted hover:text-accent-link sm:text-right"
            >
              Older:{" "}
              <span className="font-medium text-text-body group-hover:text-accent-link">
                {older.title}
              </span>{" "}
              →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      {/* Related posts */}
      {related.length > 0 && (
        <section>
          <h2 className="mb-5 text-sm font-semibold text-text-muted">
            Read More
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </footer>
  );
}
