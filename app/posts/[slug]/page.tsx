import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, getPitfall, getAllPosts, getRelatedPosts, getAdjacentPosts } from "@/lib/content";
import { renderMdx, extractToc, type TocItem } from "@/lib/mdx";
import { getCanonicalUrl } from "@/lib/seo";
import { MdxRenderer } from "@/components/mdx/MdxRenderer";
import { TagPill } from "@/components/ui/TagPill";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { Callout } from "@/components/mdx/Callout";
import { PostFooter } from "@/components/post/PostFooter";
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

  const description =
    "description" in post
      ? post.description
      : "tldr" in post
        ? (post.tldr ?? "")
        : "";

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/posts/${slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.date,
      modifiedTime: "updated" in post ? post.updated : undefined,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
    },
  };
}

function MdxFigure(props: any) {
  // rehype-pretty-code wraps code in <figure data-rehype-pretty-code-figure="">
  // If so, render with CodeBlock, passing through the pre's props
  if (props["data-rehype-pretty-code-figure"] !== undefined) {
    const preChild = props.children?.props;
    return <CodeBlock {...preChild} />;
  }
  return <figure {...props} />;
}

const mdxComponents = {
  pre: CodeBlock,
  figure: MdxFigure,
  Callout,
};

function TocSidebar({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav className="font-mono text-xs" aria-label="Table of Contents">
      <h2 className="mb-3 text-text-muted">TOC</h2>
      <ul className="space-y-1">
        {items.map((item) => (
          <li
            key={item.id}
            style={{ paddingLeft: item.depth === 3 ? "1rem" : 0 }}
          >
            <a
              href={`#${item.id}`}
              className="text-text-muted hover:text-accent-link hover:no-underline"
            >
              {item.value}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function PostJsonLd({
  post,
  url,
}: {
  post: {
    title: string;
    date: string;
    tags: string[];
    description?: string;
    tldr?: string;
    updated?: string;
  };
  url: string;
}) {
  const description =
    "description" in post && post.description
      ? post.description
      : "tldr" in post
        ? (post.tldr ?? "")
        : "";
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description,
    url,
    mainEntityOfPage: url,
    datePublished: post.date,
    dateModified: "updated" in post ? post.updated : post.date,
    keywords: post.tags,
    author: { "@type": "Person", name: "warmstone" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  const pitfall = getPitfall(slug);
  const post = article ?? pitfall;

  if (!post) notFound();

  const isPitfall = !!pitfall;
  const postMeta = getAllPosts().find((p) => p.slug === slug);
  const collection = isPitfall ? "pitfalls" as const : "articles" as const;
  const content = await renderMdx(collection, slug, mdxComponents);
  const toc = extractToc(collection, slug);

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="flex gap-12">
        {/* TOC */}
        <aside className="hidden w-48 shrink-0 lg:block">
          <div className="sticky top-8">
            <TocSidebar items={toc} />
          </div>
        </aside>

        {/* Content */}
        <article className="min-w-0 flex-1 max-w-[720px]">
          <header className="mb-8">
            <div className="flex items-center gap-2 text-[13px] text-text-muted">
              <time dateTime={post.date}>{post.date}</time>
              {postMeta && <span>· {postMeta.readingTime} min read</span>}
              {isPitfall && (
                <span className="text-accent-warning">· ⚠ pitfall</span>
              )}
            </div>

            <h1 className="mt-3 text-[32px] font-bold leading-tight text-text-primary">
              {post.title}
            </h1>

            {isPitfall && (
              <div className="mt-5 space-y-1 rounded-lg border border-white/[0.06] bg-bg-surface p-4 text-sm">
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
                <p className="text-accent-success">TL;DR: {pitfall.tldr}</p>
                {pitfall.rootCause && (
                  <p className="text-text-muted">
                    Root cause:{" "}
                    <span className="text-text-body">{pitfall.rootCause}</span>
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

          <PostJsonLd post={post} url={getCanonicalUrl(`/posts/${slug}`)} />

          <MdxRenderer content={content} />

          <PostFooter
            related={getRelatedPosts(slug)}
            newer={getAdjacentPosts(slug).newer}
            older={getAdjacentPosts(slug).older}
          />

          <footer className="mt-12 border-t border-white/[0.06] pt-6">
            <Link
              href="/"
              className="text-sm font-medium text-accent-link underline-offset-3 hover:text-text-primary"
            >
              ← cd ..
            </Link>
          </footer>
        </article>
      </div>
    </main>
  );
}
