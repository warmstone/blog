import type { Metadata } from "next";
import { getAllTags } from "@/lib/content";
import { TagPill } from "@/components/ui/TagPill";

export const metadata: Metadata = {
  title: "Tags",
  description: "Browse posts by tag",
};

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-mono text-2xl font-bold text-text-primary">
        $ ls -R tags/
      </h1>
      <p className="mt-2 text-text-muted">
        {tags.length} tags across all posts
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {tags.map(({ tag, count }) => (
          <TagPill key={tag} tag={tag} count={count} />
        ))}
      </div>
    </main>
  );
}
