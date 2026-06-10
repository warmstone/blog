# Roadmap P0 Enhancements Design

**Date**: 2026-06-10
**Status**: Draft, aligned with `docs/roadmap.md`
**Branch**: TBD

## Scope

This document is the implementation draft for selected P0 items in `docs/roadmap.md`. The canonical roadmap remains `docs/roadmap.md`; if this document conflicts with the roadmap, update this document.

Four P0 enhancements from the roadmap, excluding personal info (#1):

1. Content templates (#2)
2. Related / newer-older posts (#4)
3. Search body indexing (#5)
4. SEO polish (#6)

## 1. Content Templates

### Files

```
templates/article.mdx
templates/pitfall.mdx
templates/project.mdx
```

### Design

Each template contains the required frontmatter matching `velite.config.ts`, with placeholder values. Optional fields are included as commented examples instead of empty strings, so copying a template does not create empty `updated`, `cover`, link, or series values.

### Template: article.mdx

```yaml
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

### Template: pitfall.mdx

```yaml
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

### Template: project.mdx

```yaml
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

### README update

Add a short section explaining how to use templates.

---

## 2. Related / Newer-Older Posts

### Files

| File | Change |
|------|--------|
| `lib/content.ts` | Add `getRelatedPosts()`, `getAdjacentPosts()` |
| `components/post/PostFooter.tsx` | New — render sections |
| `app/posts/[slug]/page.tsx` | Add PostFooter at bottom |

### API

```ts
// lib/content.ts

/** Posts sharing the most tags with the given post, excluding itself and drafts */
function getRelatedPosts(slug: string, limit?: number): PostListItem[]

/** Newer and older posts by date, excluding drafts */
function getAdjacentPosts(slug: string): { newer: PostListItem | null; older: PostListItem | null }
```

### Algorithm — Related Posts

1. Get current post's tags
2. For each published post (excluding self): count shared tags
3. Sort by shared count desc → date desc
4. Return top `limit` (default 3)

### Algorithm — Adjacent Posts

1. Get all published posts sorted by date desc
2. Find index of current post
3. `newer = posts[index - 1] ?? null`
4. `older = posts[index + 1] ?? null`

Use `newer` / `older` in the API and UI to avoid ambiguity. In a date-desc list, the item above the current post is newer, not necessarily "previous" in chronological reading order.

### UI

PostFooter renders two sections (only when items exist):

- **Related Posts**: "Read More" heading, 3 PostCards in a row (reusing `components/post/PostCard.tsx`)
- **Newer/Older**: Two links — "← Newer: Title" and "Older: Title →"

---

## 3. Search Body Indexing

### Files

| File | Change |
|------|--------|
| `lib/mdx.ts` | Add `extractPlainText(rawMdx: string): string` |
| `lib/search.ts` | Integrate extraction and write `body` field to index |
| `scripts/build-search.ts` | Keep as a thin entry point calling `buildSearchIndex()` |

### `extractPlainText` Algorithm

Preferred implementation: use an MDX / remark AST pipeline to extract text nodes, so JSX children such as `<Callout>...</Callout>` are preserved in the index.

Fallback implementation if AST parsing is deferred:

1. Strip frontmatter (text between first and second `---` delimiter)
2. Strip fenced code blocks (`` ``` `` blocks)
3. Strip JSX opening / closing tags while preserving children text
4. Preserve text inside common MDX components such as `Callout`
5. Collapse multiple blank lines into one
6. Truncate to 2000 characters

### Index Integration

In `lib/search.ts`, while building each search document:

- For articles and pitfalls: read the raw `.mdx` file, call `extractPlainText(rawContent)`, and write the result to `body`.
- For projects: also index the project body text when available; include `stack.join(" ")` as additional searchable text.
- Keep `scripts/build-search.ts` as a thin wrapper around `buildSearchIndex(articles, pitfalls, projects)`.

Search index loading remains unchanged: only the search page loads `fuse.js`, not the homepage.

### Size Control

- Body capped at 2000 chars per entry
- Code blocks excluded to avoid noise
- Fuse.js `threshold` may need slight adjustment

---

## 4. SEO Polish

### Files

| File | Change |
|------|--------|
| `lib/seo.ts` | New — canonical, OG, Twitter card, JSON-LD helpers |
| `app/layout.tsx` | Global metadata defaults |
| `app/posts/[slug]/page.tsx` | Canonical via metadata, JSON-LD Article, expanded OG/Twitter |
| `app/projects/[slug]/page.tsx` | Canonical via metadata, JSON-LD SoftwareSourceCode |
| `app/opengraph-image.tsx` or `public/og-default.png` | Default OG image |

### `lib/seo.ts` Helpers

```ts
function getSiteUrl(): string
  // Returns SITE_URL env var, falls back to "http://localhost:3000" in development
  // and "https://blog.example.com" or a configured production URL otherwise

function getCanonicalUrl(path: string): string
  // getSiteUrl() + path

function getDefaultOgImage(): string
  // getSiteUrl() + "/og-default.png"

function getArticleJsonLd(post: Article | Pitfall): object
  // JSON-LD Article with headline, datePublished, dateModified, author
  // Pitfalls get additional "about" field with scenario/tldr

function getProjectJsonLd(project: Project): object
  // JSON-LD SoftwareSourceCode with name, description, url
```

### Page-level Changes

**app/layout.tsx** — Global defaults:
- Use Next App Router `metadata` exports, not manual `<head>` tags.
- `metadataBase` = `new URL(getSiteUrl())`
- `themeColor` = warm dark theme color, if supported by the current Next version
- `twitter.card` = "summary"
- `openGraph.siteName` = site name
- `openGraph.images` = default OG image

**app/posts/[slug]/page.tsx** — Article-specific:
- Canonical URL via `generateMetadata().alternates.canonical`
- `twitter:card` = "summary_large_image" (articles get large image)
- `article:published_time`, `article:modified_time`
- `article:tag` for each tag
- JSON-LD rendered in the page component as `<script type="application/ld+json">`, using `dangerouslySetInnerHTML`

**app/projects/[slug]/page.tsx** — Project-specific:
- Canonical URL via `generateMetadata().alternates.canonical`
- JSON-LD SoftwareSourceCode
- Basic OG metadata

**app/sitemap.ts / app/rss.xml/route.ts**:
- Ensure they use `getSiteUrl()` instead of hardcoded URLs

### OG Image

Use one of these explicit implementation paths:

**Option A — static file, simplest**

- Add `public/og-default.png`
- Warm dark background matching the site's warm design
- Site name "warmstone.dev" centered
- 1200×630 dimensions (standard OG size)
- Commit the PNG with the code

**Option B — dynamic default image**

- Add `app/opengraph-image.tsx`
- Use Next `ImageResponse`
- Generate a 1200×630 PNG with the site name and warm dark theme

Start with Option A unless a generated image is already available.

---

## Implementation Order

1. Content templates (independent, no deps)
2. Related / newer-older posts (depends on `lib/content.ts` patterns)
3. Search body indexing (depends on `lib/mdx.ts`)
4. SEO polish (touches the most files, do last to minimize conflicts)

## Acceptance Criteria

- Copying a template and filling in fields produces a valid MDX file
- Related posts share at least one tag with the current post
- Current post never appears in its own related/newer/older lists
- Draft posts never appear in recommendations
- Search can find posts by body text keywords
- Code block content does not pollute search results
- Article pages have canonical URL, full OG metadata, and JSON-LD
- Sharing a post on Twitter/X shows title, description, and image
- Project body text or stack is searchable
- `npm run build` succeeds end-to-end
