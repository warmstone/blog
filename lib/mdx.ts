import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import type { Options as PrettyCodeOptions } from "rehype-pretty-code";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { readMdxSource } from "./plaintext";

const prettyCodeOptions: PrettyCodeOptions = {
  theme: "github-dark",
  keepBackground: false,
  defaultLang: "plaintext",
};

const rehypePlugins: any[] = [
  rehypeSlug,
  [rehypePrettyCode, prettyCodeOptions],
];

/** Re-exported from plaintext */
export { extractPlainText } from "./plaintext";

export function estimateReadingTime(
  collection: "articles" | "pitfalls",
  slug: string,
): number {
  const raw = readMdxSource(collection, slug);
  const bodyOnly = raw
    .replace(/^---\n[\s\S]*?\n---\n?/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<[^>]+>/g, " ");
  const cjkChars = bodyOnly.match(/[\u4e00-\u9fff]/g)?.length ?? 0;
  const latinWords = bodyOnly.replace(/[\u4e00-\u9fff]/g, " ").match(/\b[\w-]+\b/g)?.length ?? 0;
  const minutes = Math.ceil((cjkChars / 350) + (latinWords / 220));
  return Math.max(1, minutes);
}

/** TOC item */
export type TocItem = {
  depth: 2 | 3;
  value: string;
  id: string;
};

/** Compile and render MDX to React element, with custom components */
export async function renderMdx(
  collection: "articles" | "pitfalls" | "projects",
  slug: string,
  components?: MDXRemoteProps["components"],
) {
  const rawSource = readMdxSource(collection, slug);
  // Strip frontmatter — MDX 3.x doesn't auto-strip it from the body
  const bodyOnly = rawSource.replace(/^---\n[\s\S]*?\n---\n?/, "");
  const result = await compileMDX({
    source: bodyOnly,
    components,
    options: {
      mdxOptions: { rehypePlugins },
    },
  });
  return result.content;
}

/** Extract TOC from raw MDX source by parsing headings */
export function extractToc(
  collection: "articles" | "pitfalls" | "projects",
  slug: string,
): TocItem[] {
  const raw = readMdxSource(collection, slug);
  const bodyOnly = raw.replace(/^---\n[\s\S]*?\n---\n?/, "");
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const toc: TocItem[] = [];
  let match: RegExpExecArray | null;
  while ((match = headingRegex.exec(bodyOnly)) !== null) {
    const depth = match[1].length as 2 | 3;
    const value = match[2]
      .replace(/[`*_~\[\]]/g, "")
      .trim();
    const id = value
      .toLowerCase()
      .replace(/[^a-z0-9一-鿿]+/g, "-")
      .replace(/^-|-$/g, "");
    toc.push({ depth, value, id });
  }
  return toc;
}
