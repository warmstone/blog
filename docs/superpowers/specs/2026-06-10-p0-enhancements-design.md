# P0 Enhancements Design

**Date**: 2026-06-10
**Status**: Approved
**Branch**: TBD

## Scope

Four P0 enhancements from the roadmap, excluding personal info (#1):

1. Content templates (#2)
2. Related / prev-next posts (#4)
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

Each template contains the full frontmatter matching `velite.config.ts`, with placeholder values. Body includes structural hints in comments to help the author start writing.

### Template: article.mdx

```yaml
---
title: "TITLE_HERE"
slug: article-slug
description: "一句话描述"
date: "YYYY-MM-DD"
updated: ""
tags: ["tag1", "tag2"]
draft: true
featured: false
series: ""
cover: ""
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
updated: ""
tags: ["tag1", "tag2"]
draft: true
scenario: "场景描述（如：本地开发、生产部署）"
solved: true
tldr: "一句话总结"
rootCause: ""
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
updated: ""
tags: ["tag1", "tag2"]
draft: true
featured: false
status: active
stack: ["Tech1", "Tech2"]
links:
  github: ""
  demo: ""
  article: ""
cover: ""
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

## 2. Related / Prev-Next Posts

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

/** Previous and next posts by date, excluding drafts */
function getAdjacentPosts(slug: string): { prev: PostListItem | null; next: PostListItem | null }
```

### Algorithm — Related Posts

1. Get current post's tags
2. For each published post (excluding self): count shared tags
3. Sort by shared count desc → date desc
4. Return top `limit` (default 3)

### Algorithm — Adjacent Posts

1. Get all published posts sorted by date desc
2. Find index of current post
3. prev = posts[index - 1] or null, next = posts[index + 1] or null

### UI

PostFooter renders two sections (only when items exist):

- **Related Posts**: "Read More" heading, 3 PostCards in a row (reusing `components/post/PostCard.tsx`)
- **Prev/Next**: Two links — "← Previous: Title" and "Next: Title →"

---

## 3. Search Body Indexing

### Files

| File | Change |
|------|--------|
| `lib/mdx.ts` | Add `extractPlainText(rawMdx: string): string` |
| `scripts/build-search.ts` | Call extraction, write `body` field to index |

### `extractPlainText` Algorithm

1. Strip frontmatter (text between first and second `---` delimiter)
2. Strip fenced code blocks (`` ``` `` blocks)
3. Strip JSX tags (`<...>`), preserving inner text content
4. Collapse multiple blank lines into one
5. Truncate to 2000 characters

### Index Integration

In `scripts/build-search.ts`, for each article/pitfall:
- Read the raw `.mdx` file from `content/`
- Call `extractPlainText(rawContent)`
- Add the result as the `body` field in the search index entry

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
| `app/layout.tsx` | Global Twitter card, OG defaults, viewport meta, canonical |
| `app/posts/[slug]/page.tsx` | Canonical, JSON-LD Article, expanded OG/Twitter |
| `app/projects/[slug]/page.tsx` | Canonical, JSON-LD SoftwareSourceCode |
| `public/og-default.png` | New — default OG image |

### `lib/seo.ts` Helpers

```ts
function getSiteUrl(): string
  // Returns SITE_URL env var, falls back to "http://localhost:3000"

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
- `<meta name="viewport" ...>` (already handled by Next.js)
- `<meta name="theme-color" content="#1a1a1a">`
- `twitter:card` = "summary"
- `og:image` = getDefaultOgImage()
- `og:site_name` = site name

**app/posts/[slug]/page.tsx** — Article-specific:
- Canonical URL via `<link rel="canonical">`
- `twitter:card` = "summary_large_image" (articles get large image)
- `article:published_time`, `article:modified_time`
- `article:tag` for each tag
- JSON-LD `<script type="application/ld+json">` in page head

**app/projects/[slug]/page.tsx** — Project-specific:
- Canonical URL
- JSON-LD SoftwareSourceCode
- Basic OG metadata

**app/sitemap.ts / app/rss.xml/route.ts**:
- Ensure they use `getSiteUrl()` instead of hardcoded URLs

### OG Image

Static PNG (`public/og-default.png`):
- Warm dark background matching the site's warm design
- Site name "warmstone.dev" centered
- 1200×630 dimensions (standard OG size)

---

## Implementation Order

1. Content templates (independent, no deps)
2. Related / prev-next posts (depends on `lib/content.ts` patterns)
3. Search body indexing (depends on `lib/mdx.ts`)
4. SEO polish (touches the most files, do last to minimize conflicts)

## Acceptance Criteria

- Copying a template and filling in fields produces a valid MDX file
- Related posts share at least one tag with the current post
- Current post never appears in its own related/adjacent lists
- Draft posts never appear in recommendations
- Search can find posts by body text keywords
- Code block content does not pollute search results
- Article pages have canonical URL, full OG metadata, and JSON-LD
- Sharing a post on Twitter/X shows title, description, and image
- `npm run build` succeeds end-to-end
