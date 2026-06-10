import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, getPitfall, getAllPosts } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { MdxRenderer } from "@/components/mdx/MdxRenderer";
import { TagPill } from "@/components/ui/TagPill";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  const pitfall = getPitfall(slug);
  const post = article ?? pitfall;
  if (!post) return { title: "Not found" };

  return {
    title: post.title,
    description: "description" in post ? post.description : post.tldr ?? "",
    openGraph: {
      title: post.title,
      description:
        "description" in post ? post.description : post.tldr ?? "",
      type: "article",
      publishedTime: post.date,
      modifiedTime: "updated" in post ? post.updated : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  const pitfall = getPitfall(slug);
  const post = article ?? pitfall;

  if (!post) notFound();

  const isPitfall = !!pitfall;
  const postMeta = getAllPosts().find((p) => p.slug === slug);
  const collection = isPitfall ? "pitfalls" : "articles";
  const content = await renderMdx(collection, slug);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex gap-8">
        {/* TOC placeholder — Phase 3 */}
        <aside className="hidden w-48 shrink-0 lg:block">
          <div className="sticky top-8 font-mono text-xs text-text-subtle">
            ## TOC
            <p className="mt-2 text-text-muted">(coming soon)</p>
          </div>
        </aside>

        {/* Content */}
        <article className="min-w-0 flex-1 max-w-[720px]">
          <header className="mb-8">
            <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
              <time dateTime={post.date}>{post.date}</time>
              {postMeta && <span>· {postMeta.readingTime} min read</span>}
              {isPitfall && (
                <span className="text-accent-warning">· ⚠ pitfall</span>
              )}
            </div>

            <h1 className="mt-2 font-mono text-2xl font-bold text-text-primary">
              {post.title}
            </h1>

            {isPitfall && (
              <div className="mt-4 space-y-1 font-mono text-sm">
                <p className="text-text-muted">
                  Scenario:{" "}
                  <span className="text-text-body">{pitfall.scenario}</span>
                </p>
                <p className="text-text-muted">
                  Status:{" "}
                  <span
                    className={
                      pitfall.solved
                        ? "text-accent-success"
                        : "text-accent-warning"
                    }
                  >
                    {pitfall.solved ? "Solved" : "Unsolved"}
                  </span>
                </p>
                <p className="text-accent-success">
                  TL;DR: {pitfall.tldr}
                </p>
                {pitfall.rootCause && (
                  <p className="text-text-muted">
                    Root cause:{" "}
                    <span className="text-text-body">
                      {pitfall.rootCause}
                    </span>
                  </p>
                )}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag: string) => (
                <TagPill key={tag} tag={tag} />
              ))}
            </div>
          </header>

          <MdxRenderer content={content} />

          <footer className="mt-12 border-t border-bg-muted pt-6">
            <Link
              href="/"
              className="font-mono text-sm text-accent-link hover:underline"
            >
              ← cd ..
            </Link>
          </footer>
        </article>
      </div>
    </main>
  );
}
