# P0 Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement 4 P0 roadmap enhancements: content templates, related/newer-older posts, search body indexing, and SEO polish.

**Architecture:** Incremental additions — 3 template files, 2 new utility functions in lib/content.ts, 1 new component, text extraction in lib/mdx.ts, body indexing in lib/search.ts, and a lib/seo.ts helper with metadata enrichment across layout and page files. No architectural changes.

**Tech Stack:** Next.js 16 App Router, Velite, MDX, Tailwind CSS 4, TypeScript

---

### Task 1: Create feature branch

**Files:** none

- [ ] **Step 1: Create and switch to new branch**

```bash
git checkout -b feat/p0-enhancements
```

- [ ] **Step 2: Verify branch**

```bash
git branch --show-current
```

Expected: `feat/p0-enhancements`

---

### Task 2: Content templates

**Files:**
- Create: `templates/article.mdx`
- Create: `templates/pitfall.mdx`
- Create: `templates/project.mdx`

- [ ] **Step 1: Create templates directory**

```bash
mkdir -p templates
```

- [ ] **Step 2: Create article template**

Write `templates/article.mdx`:

```mdx
---
title: "TITLE_HERE"
slug: article-slug
description: "一句话描述"
date: "YYYY-MM-DD"
tags: ["tag1", "tag2"]
draft: true
featured: false
# updated: "YYYY-MM-DD"
# series: "series-slug"
# cover: "/images/articles/cover.png"
---

## 背景

<!-- 为什么写这篇文章，解决什么问题 -->

## 正文

<!-- 核心内容 -->

## 总结

<!-- 关键要点回顾 -->
```

- [ ] **Step 3: Create pitfall template**

Write `templates/pitfall.mdx`:

```mdx
---
title: "TITLE_HERE"
slug: pitfall-slug
description: "一句话描述"
date: "YYYY-MM-DD"
tags: ["tag1", "tag2"]
draft: true
scenario: "场景描述（如：本地开发、生产部署）"
solved: true
tldr: "一句话总结"
# updated: "YYYY-MM-DD"
# rootCause: "根因说明"
---

## 现象

<!-- 发生了什么 -->

## 排查过程

<!-- 排查步骤 -->

## 解决方案

<!-- 如何解决 -->
```

- [ ] **Step 4: Create project template**

Write `templates/project.mdx`:

```mdx
---
title: "PROJECT_NAME"
slug: project-slug
description: "一句话描述"
date: "YYYY-MM-DD"
tags: ["tag1", "tag2"]
draft: true
featured: false
status: "active"
stack: ["Tech1", "Tech2"]
links:
  github: "https://github.com/yourname/project"
  # demo: "https://example.com"
  # article: "/posts/article-slug"
# updated: "YYYY-MM-DD"
# cover: "/images/projects/project.png"
---

## 这是什么

<!-- 项目一句话介绍 -->

## 功能

<!-- 核心功能列表 -->

## 技术栈

<!-- 技术选型说明 -->
```

- [ ] **Step 5: Verify templates are valid files**

```bash
ls -la templates/
```

Expected: 3 `.mdx` files listed.

- [ ] **Step 6: Commit**

```bash
git add templates/
git commit -m "feat: add content templates for article, pitfall, project

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 3: README — document templates

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Add templates section to README**

In `README.md`, after the "快速开始" section and before "项目结构", insert a section about templates. Add after the "常用脚本" table:

```markdown
## 使用模板创建新内容

项目提供了三类内容模板，位于 `templates/` 目录：

```bash
cp templates/article.mdx content/articles/my-post.mdx
cp templates/pitfall.mdx content/pitfalls/my-pitfall.mdx
cp templates/project.mdx content/projects/my-project.mdx
```

复制后修改 frontmatter 中的占位符（`TITLE_HERE`、`YYYY-MM-DD` 等），设置 `draft: false` 即可发布。

模板中包含：
- 所有必填 frontmatter 字段
- 可选字段以注释形式存在，按需取消注释
- 正文结构提示（Markdown 注释形式）
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add templates usage section to README

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 4: Related posts and newer/older posts — data functions

**Files:**
- Modify: `lib/content.ts`

- [ ] **Step 1: Add getRelatedPosts function**

In `lib/content.ts`, add after `getAllTagParams()` (around line 121):

```ts
/** Get related posts by shared tags, excluding self and drafts. Sorted by shared tag count desc, then date desc. */
export function getRelatedPosts(slug: string, limit = 3): PostListItem[] {
  const all = getAllPosts();
  const current = all.find((p) => p.slug === slug);
  if (!current || current.tags.length === 0) return [];

  const scored = all
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      shared: p.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        new Date(b.post.date).getTime() - new Date(a.post.date).getTime(),
    );

  return scored.slice(0, limit).map(({ post }) => post);
}
```

- [ ] **Step 2: Add getAdjacentPosts function**

In `lib/content.ts`, add after `getRelatedPosts`:

```ts
/** Get newer and older posts by date. In a date-desc list, newer is the item above (later date), older is the item below (earlier date). */
export function getAdjacentPosts(slug: string): {
  newer: PostListItem | null;
  older: PostListItem | null;
} {
  const all = getAllPosts(); // already sorted by date desc
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) return { newer: null, older: null };

  return {
    newer: all[idx - 1] ?? null,
    older: all[idx + 1] ?? null,
  };
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add lib/content.ts
git commit -m "feat: add getRelatedPosts and getAdjacentPosts to lib/content

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 5: PostFooter component

**Files:**
- Create: `components/post/PostFooter.tsx`

- [ ] **Step 1: Create PostFooter component**

Write `components/post/PostFooter.tsx`:

```tsx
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
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/post/PostFooter.tsx
git commit -m "feat: add PostFooter component with related and newer/older posts

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 6: Integrate PostFooter into post page

**Files:**
- Modify: `app/posts/[slug]/page.tsx`

- [ ] **Step 1: Import PostFooter, getRelatedPosts, getAdjacentPosts**

In `app/posts/[slug]/page.tsx`, update imports at the top:

```tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, getPitfall, getAllPosts, getRelatedPosts, getAdjacentPosts } from "@/lib/content";
import { renderMdx, extractToc, type TocItem } from "@/lib/mdx";
import { MdxRenderer } from "@/components/mdx/MdxRenderer";
import { TagPill } from "@/components/ui/TagPill";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { Callout } from "@/components/mdx/Callout";
import { PostFooter } from "@/components/post/PostFooter";
import Link from "next/link";
```

- [ ] **Step 2: Add PostFooter above the footer back-link**

In the same file, replace the existing `<footer>` back-link with PostFooter + simplified back-link. Find:

```tsx
          <footer className="mt-12 border-t border-white/[0.06] pt-6">
            <Link
              href="/"
              className="text-sm font-medium text-accent-link underline-offset-3 hover:text-text-primary"
            >
              ← cd ..
            </Link>
          </footer>
```

Replace with:

```tsx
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
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Build test**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add app/posts/\[slug\]/page.tsx
git commit -m "feat: integrate PostFooter into post detail page

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 7: Extract plain text from MDX

**Files:**
- Modify: `lib/mdx.ts`

- [ ] **Step 1: Add extractPlainText function**

In `lib/mdx.ts`, add after `estimateReadingTime` (around line 67):

```ts
/** Extract plain text from raw MDX source for search indexing.
 *  Strips frontmatter, code blocks, JSX tags, and Markdown syntax. */
export function extractPlainText(rawMdx: string, maxLength = 2000): string {
  let text = rawMdx;

  // 1. Strip frontmatter (first --- to second ---)
  text = text.replace(/^---\n[\s\S]*?\n---\n?/, "");

  // 2. Strip fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, " ");

  // 3. Strip inline code
  text = text.replace(/`[^`]+`/g, " ");

  // 4. Strip JSX opening/closing tags (preserves inner text for components like <Callout>)
  text = text.replace(/<\/?[A-Z][A-Za-z]*\b[^>]*>/g, " ");

  // 5. Strip HTML tags
  text = text.replace(/<[^>]+>/g, " ");

  // 6. Strip Markdown link syntax, keep text: [text](url) → text
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");

  // 7. Strip image syntax: ![alt](url) → alt
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");

  // 8. Strip remaining Markdown formatting characters
  text = text.replace(/[*_~#>|`]/g, " ");

  // 9. Collapse whitespace
  text = text.replace(/\s+/g, " ").trim();

  // 10. Truncate
  if (text.length > maxLength) {
    text = text.slice(0, maxLength);
  }

  return text;
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add lib/mdx.ts
git commit -m "feat: add extractPlainText for MDX body text extraction

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 8: Integrate body text into search index

**Files:**
- Modify: `lib/search.ts`

- [ ] **Step 1: Import readMdxSource and extractPlainText**

In `lib/search.ts`, update the import:

```ts
import fs from "fs";
import path from "path";
import type { Article, Pitfall, Project } from "./content";
import { readMdxSource, extractPlainText } from "./mdx";
```

- [ ] **Step 2: Update article body extraction**

In `lib/search.ts`, replace the article loop body (around line 25):

Replace:
```ts
      body: "", // body text extracted from MDX — skipped for now, search by metadata
```

With:
```ts
      body: extractPlainText(readMdxSource("articles", a.slug)),
```

- [ ] **Step 3: Update pitfall body extraction**

Replace:
```ts
      body: p.tldr ?? "",
```

With:
```ts
      body: extractPlainText(readMdxSource("pitfalls", p.slug)),
```

- [ ] **Step 4: Update project body extraction**

Replace:
```ts
      body: proj.stack.join(" "),
```

With:
```ts
      body:
        extractPlainText(readMdxSource("projects", proj.slug)) +
        " " +
        proj.stack.join(" "),
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 6: Build test (includes search index generation)**

```bash
npm run build
```

Expected: build succeeds, search-index.json has body content.

- [ ] **Step 7: Verify search index has body text**

```bash
cat public/search-index.json | head -c 500
```

Expected: `body` fields should contain non-empty text (not just `""`).

- [ ] **Step 8: Commit**

```bash
git add lib/search.ts
git commit -m "feat: index MDX body text in search for full-text search

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 9: SEO helpers

**Files:**
- Create: `lib/seo.ts`

- [ ] **Step 1: Create lib/seo.ts**

Write `lib/seo.ts`:

```ts
/** Get the site base URL. Uses SITE_URL env var in production, falls back to localhost in dev. */
export function getSiteUrl(): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  if (process.env.NODE_ENV === "production") return "https://blog.example.com";
  return "http://localhost:3000";
}

export function getCanonicalUrl(path: string): string {
  return `${getSiteUrl()}${path}`;
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add lib/seo.ts
git commit -m "feat: add lib/seo.ts with site URL and canonical helpers

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 10: Global SEO defaults in layout

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Update layout metadata with SEO defaults**

Replace the entire contents of `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "~/blog",
    template: "%s | ~/blog",
  },
  description: "技术文章、踩坑日记、项目展示。",
  openGraph: {
    siteName: "~/blog",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary",
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="bg-bg-primary text-text-body">
      <body className="min-h-screen antialiased">
        <SiteHeader />
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add global SEO defaults — metadataBase, OG, Twitter card, RSS alternate

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 11: Article page SEO — canonical, Twitter, article metadata

**Files:**
- Modify: `app/posts/[slug]/page.tsx`

- [ ] **Step 1: Add SEO imports**

In `app/posts/[slug]/page.tsx`, add the import at the top (alongside existing imports):

```tsx
import { getCanonicalUrl } from "@/lib/seo";
```

- [ ] **Step 2: Update generateMetadata with canonical, Twitter, article tags**

Replace the `generateMetadata` function:

```tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  const pitfall = getPitfall(slug);
  const post = article ?? pitfall;
  if (!post) return { title: "Not found" };

  const description =
    "description" in post ? post.description : "tldr" in post ? (post.tldr ?? "") : "";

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
```

- [ ] **Step 3: Add JSON-LD to the page component**

In the same file, add a JSON-LD helper function before the `PostPage` component (after the `TocSidebar` component):

```tsx
function PostJsonLd({
  post,
  url,
}: {
  post: ReturnType<typeof getArticle> extends infer T ? (T extends null ? never : T) : never;
  url: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description:
      "description" in post ? post.description : "tldr" in post ? (post.tldr ?? "") : "",
    datePublished: post.date,
    dateModified: "updated" in post ? post.updated : post.date,
    author: {
      "@type": "Person",
      name: "warmstone",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

Simplify the type — actually, post is `Article | Pitfall`. Let me just use `any` for the JSON-LD function or define a simpler type:

```tsx
function PostJsonLd({ post, url }: { post: { title: string; date: string; tags: string[]; [key: string]: any }; url: string }) {
  const description =
    "description" in post
      ? post.description
      : "tldr" in post
        ? (post.tldr ?? "")
        : "";
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description,
    datePublished: post.date,
    dateModified: "updated" in post ? post.updated : post.date,
    author: { "@type": "Person", name: "warmstone" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

- [ ] **Step 4: Render JSON-LD in the page**

In the `PostPage` component, add `<PostJsonLd ... />` inside the `<article>` element, right after `<header>` closes and before `<MdxRenderer>`:

```tsx
          <PostJsonLd post={post} url={getCanonicalUrl(`/posts/${slug}`)} />
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 6: Build test**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 7: Commit**

```bash
git add app/posts/\[slug\]/page.tsx
git commit -m "feat: add canonical, Twitter card, article OG, JSON-LD to post pages

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 12: Project page SEO

**Files:**
- Modify: `app/projects/[slug]/page.tsx`

- [ ] **Step 1: Add SEO imports**

In `app/projects/[slug]/page.tsx`, add imports:

```tsx
import { getCanonicalUrl } from "@/lib/seo";
```

- [ ] **Step 2: Update generateMetadata**

Replace the `generateMetadata` function:

```tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      publishedTime: project.date,
      modifiedTime: project.updated,
      tags: project.tags,
    },
  };
}
```

- [ ] **Step 3: Add JSON-LD to the page component**

Add a JSON-LD component before `ProjectPage`:

```tsx
function ProjectJsonLd({ project }: { project: { title: string; description: string; date: string; stack: string[]; links: { github?: string; demo?: string } } }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    dateCreated: project.date,
    programmingLanguage: project.stack,
    codeRepository: project.links.github,
    url: project.links.demo,
    author: { "@type": "Person", name: "warmstone" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

- [ ] **Step 4: Render JSON-LD in the page**

In `ProjectPage`, add `<ProjectJsonLd project={project} />` right after the `<header>` closes and before `<MdxRenderer>`:

```tsx
          <ProjectJsonLd project={project} />
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 6: Build test**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 7: Commit**

```bash
git add app/projects/\[slug\]/page.tsx
git commit -m "feat: add canonical, OG metadata, JSON-LD to project pages

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 13: sitemap and RSS — use getSiteUrl

**Files:**
- Modify: `app/sitemap.ts`
- Modify: `app/rss.xml/route.ts`

- [ ] **Step 1: Update sitemap to use getSiteUrl**

In `app/sitemap.ts`, replace the hardcoded SITE_URL fallback:

Replace:
```ts
  const siteUrl = process.env.SITE_URL ?? "https://blog.example.com";
```

With:
```ts
import { getSiteUrl } from "@/lib/seo";
// ...
  const siteUrl = getSiteUrl();
```

Also replace the bare `siteUrl` reference in the entries (no change needed — `siteUrl` variable name stays the same, just its source changes).

- [ ] **Step 2: Update RSS to use getSiteUrl**

In `app/rss.xml/route.ts`, replace the hardcoded SITE_URL fallback:

Replace:
```ts
  const siteUrl = process.env.SITE_URL ?? "https://blog.example.com";
```

With:
```ts
import { getSiteUrl } from "@/lib/seo";
// ...
  const siteUrl = getSiteUrl();
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Build test**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add app/sitemap.ts app/rss.xml/route.ts
git commit -m "feat: use centralized getSiteUrl in sitemap and RSS

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 14: Default OG image via opengraph-image.tsx

**Files:**
- Create: `app/opengraph-image.tsx`

- [ ] **Step 1: Create dynamic OG image route**

Write `app/opengraph-image.tsx`:

```tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "~/blog — 技术文章、踩坑日记、项目展示";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#1a1a1a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "#e8d5b7",
            letterSpacing: "-0.02em",
          }}
        >
          ~/blog
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#a09080",
            marginTop: 20,
          }}
        >
          技术文章 · 踩坑日记 · 项目展示
        </div>
      </div>
    ),
  );
}
```

- [ ] **Step 2: Build test**

```bash
npm run build
```

Expected: build succeeds. The opengraph-image route is generated at `/opengraph-image`.

- [ ] **Step 3: Commit**

```bash
git add app/opengraph-image.tsx
git commit -m "feat: add dynamic OG image via opengraph-image.tsx

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

### Task 15: Final build verification

**Files:** none

- [ ] **Step 1: Clean build from scratch**

```bash
rm -rf .next .velite public/search-index.json && npm run build
```

Expected: build succeeds with no errors.

- [ ] **Step 2: Verify search index body content**

```bash
node -e "const idx = require('./public/search-index.json'); idx.forEach(d => console.log(d.title.slice(0,30), '→ body length:', d.body.length))"
```

Expected: all entries have `body.length > 0`.

- [ ] **Step 3: Verify output page contains JSON-LD**

```bash
ls -la .next/server/app/posts/hello-world.html 2>/dev/null && grep -c 'application/ld+json' .next/server/app/posts/hello-world.html
```

Expected: count ≥ 1 (at least one JSON-LD script tag).

- [ ] **Step 4: Commit final verification**

```bash
git add -A
git diff --cached --stat
```

If no uncommitted changes, skip commit.

---

## Self-Review

1. **Spec coverage:** All 4 features are covered. Task 2-3 = templates, Task 4-6 = related/newer-older posts, Task 7-8 = search indexing, Task 9-14 = SEO.
2. **Placeholder scan:** No TBD/TODO — every step has specific code.
3. **Type consistency:** Function names match across tasks (getRelatedPosts, getAdjacentPosts, extractPlainText, getSiteUrl, getCanonicalUrl).
