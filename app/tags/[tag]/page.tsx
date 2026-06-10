import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostsByTagSlug, getAllTags, getAllTagParams } from "@/lib/content";
import { PostCard } from "@/components/post/PostCard";
import Link from "next/link";
import { resolveTagFromSlug } from "@/lib/tags";

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  return getAllTagParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag: tagSlug } = await params;
  const tag = resolveTagFromSlug(tagSlug, getAllTags().map((item) => item.tag));
  if (!tag) return { title: "Tag not found" };
  return {
    title: `#${tag}`,
    description: `Posts tagged with ${tag}`,
  };
}

export default async function TagPage({ params }: Props) {
  const { tag: tagSlug } = await params;
  const tag = resolveTagFromSlug(tagSlug, getAllTags().map((item) => item.tag));
  const posts = getPostsByTagSlug(tagSlug);

  if (!tag || posts.length === 0) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <Link
          href="/tags"
          className="font-mono text-sm text-accent-link hover:underline"
        >
          ← cd ../tags
        </Link>
      </div>

      <h1 className="font-mono text-2xl font-bold text-text-primary">
        $ grep #{tag} ./posts/
      </h1>
      <p className="mt-2 text-text-muted">
        {posts.length} post{posts.length > 1 ? "s" : ""} tagged with &quot;{tag}&quot;
      </p>

      <div className="mt-8">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </main>
  );
}
