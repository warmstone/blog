import Link from "next/link";
import { tagToSlug } from "@/lib/tags";

interface TagPillProps {
  tag: string;
  count?: number;
  active?: boolean;
}

export function TagPill({ tag, count, active }: TagPillProps) {
  return (
    <Link
      href={`/tags/${tagToSlug(tag)}`}
      className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-xs tracking-[0.03em] transition-colors duration-150 hover:no-underline ${
        active
          ? "border-accent-link/30 bg-accent-link/15 text-accent-link"
          : "border-white/5 bg-bg-muted text-text-muted hover:bg-bg-elevated hover:text-text-body"
      }`}
    >
      {tag}
      {count !== undefined && (
        <span className="ml-1 text-text-muted/80">({count})</span>
      )}
    </Link>
  );
}
