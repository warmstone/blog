import { articles, pitfalls, projects } from "../.velite";
import type { Article, Pitfall, Project } from "../.velite";
import { estimateReadingTime } from "./mdx";
import { resolveTagFromSlug, tagToSlug } from "./tags";

export type { Article, Pitfall, Project };

// ─── Unified post list item ───────────────────────────────────────

export type PostListItem = {
  type: "article" | "pitfall";
  title: string;
  slug: string;
  url: `/posts/${string}`;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  featured: boolean;
  readingTime: number;
  series?: string;
  scenario?: string;
  solved?: boolean;
  tldr?: string;
};

function toPostListItem(
  item: Article | Pitfall,
  type: "article" | "pitfall",
): PostListItem {
  const base: PostListItem = {
    type,
    title: item.title,
    slug: item.slug,
    url: `/posts/${item.slug}`,
    description:
      "description" in item && item.description
        ? item.description
        : "tldr" in item
          ? (item.tldr ?? "")
          : "",
    date: item.date,
    updated: "updated" in item ? (item.updated ?? undefined) : undefined,
    tags: item.tags,
    draft: item.draft,
    featured: ("featured" in item ? item.featured : false) ?? false,
    readingTime: estimateReadingTime(type === "article" ? "articles" : "pitfalls", item.slug),
  };

  if ("series" in item && item.series) base.series = item.series;
  if ("scenario" in item) base.scenario = item.scenario;
  if ("solved" in item) base.solved = item.solved;
  if ("tldr" in item) base.tldr = item.tldr;

  return base;
}

// ─── Queries — posts ──────────────────────────────────────────────

/** All published posts (articles + pitfalls), sorted by date desc */
export function getAllPosts(): PostListItem[] {
  const all = [
    ...articles
      .filter((a) => !a.draft)
      .map((a) => toPostListItem(a, "article")),
    ...pitfalls
      .filter((p) => !p.draft)
      .map((p) => toPostListItem(p, "pitfall")),
  ];
  all.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  return all;
}

/** Get full article data by slug (includes MDX code) */
export function getArticle(slug: string): Article | null {
  return articles.find((a) => a.slug === slug && !a.draft) ?? null;
}

/** Get full pitfall data by slug (includes MDX code) */
export function getPitfall(slug: string): Pitfall | null {
  return pitfalls.find((p) => p.slug === slug && !p.draft) ?? null;
}

/** Get a single post by slug */
export function getPost(slug: string): PostListItem | null {
  const article = articles.find((a) => a.slug === slug && !a.draft);
  if (article) return toPostListItem(article, "article");
  const pitfall = pitfalls.find((p) => p.slug === slug && !p.draft);
  if (pitfall) return toPostListItem(pitfall, "pitfall");
  return null;
}

/** Get published posts filtered by tag */
export function getPostsByTag(tag: string): PostListItem[] {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

export function getPostsByTagSlug(tagSlug: string): PostListItem[] {
  const tag = resolveTagFromSlug(tagSlug, getAllTags().map((item) => item.tag));
  return tag ? getPostsByTag(tag) : [];
}

/** Get all tags with post counts */
export function getAllTags(): { tag: string; count: number }[] {
  const tagMap = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAllTagParams(): { tag: string }[] {
  return getAllTags().map(({ tag }) => ({ tag: tagToSlug(tag) }));
}

// ─── Queries — projects ───────────────────────────────────────────

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => !p.draft && p.featured);
}

export function getAllProjects(): Project[] {
  return projects.filter((p) => !p.draft);
}

export function getProject(slug: string): Project | null {
  return projects.find((p) => p.slug === slug && !p.draft) ?? null;
}
