# 程序员个人博客设计文档

**创建日期**: 2026-06-10  
**状态**: 重新设计版，待实现  
**目标版本**: MVP

---

## 1. 项目概述

这是一个面向程序员个人品牌建设的静态内容站点。它不只是一组文章列表，而是一个长期维护的技术知识库、项目展厅和求职名片。

站点的核心目标：

- **沉淀技术判断**: 发布有上下文、有取舍、有复盘的技术文章。
- **降低重复踩坑**: 记录问题、定位过程、根因和解决方案。
- **展示真实能力**: 用项目、文章和经历证明工程能力，而不是只展示简历关键词。
- **保持低维护成本**: 内容以 MDX 文件维护，构建期生成页面、索引、RSS 和 SEO 元数据。

## 2. 用户与使用场景

### 目标读者

| 用户 | 需求 | 站点应提供的价值 |
|---|---|---|
| 作者本人 | 快速写作、归档、复用经验 | 内容结构稳定，写作入口简单，搜索和标签好用 |
| 技术读者 | 查找解决方案和深度文章 | TL;DR、代码块、目录、标签和相关文章 |
| 招聘方 / 合作者 | 判断技术方向和项目能力 | About、Projects、精选文章、联系方式 |
| 搜索引擎访问者 | 从具体问题进入文章 | 清晰标题、摘要、结构化元数据、可索引页面 |

### 核心访问路径

1. 从搜索引擎进入某篇文章，阅读解决方案，再查看相关标签或作者信息。
2. 从首页浏览最近文章，筛选标签，进入文章详情。
3. 从项目页查看代表项目，跳转 GitHub 或在线演示。
4. 从 About 页快速了解技能栈、经历、联系方式和精选内容。

## 3. 产品范围

### MVP 包含

- 首页文章流，混合展示技术文章和踩坑日记。
- 文章详情页，支持 MDX、目录、代码高亮、代码复制、相关文章。
- 标签页，支持按标签筛选文章和踩坑日记。
- 搜索页，支持客户端模糊搜索。
- 项目列表页和项目详情页。
- About 页，作为结构化求职名片。
- RSS Feed、sitemap、基础 SEO metadata。
- 响应式布局，兼容移动端阅读。

### MVP 暂不包含

- 评论系统。
- 用户登录和后台 CMS。
- 在线编辑器。
- 访问统计面板。
- 多语言。
- 深色 / 浅色主题切换。

后续可扩展评论、订阅、阅读统计和 newsletter，但这些不影响 MVP 的内容模型。

## 4. 技术方案

| 层 | 选型 | 说明 |
|---|---|---|
| 应用框架 | Next.js App Router + TypeScript | 支持静态生成、路由 metadata、部署生态成熟 |
| 内容处理 | Velite + MDX | 通过 Zod 校验 frontmatter，构建期输出类型安全数据 |
| 样式 | Tailwind CSS | 快速实现一致的设计 token 和响应式布局 |
| 代码高亮 | Shiki + rehype-pretty-code | 构建期高亮，支持主题、行号、文件名和高亮行 |
| 搜索 | 静态 JSON 索引 + fuse.js | 不需要后端，适合个人站内容规模 |
| Feed / SEO | Route Handler + metadata API | 生成 RSS、sitemap、Open Graph 和 canonical URL |
| 部署 | Vercel | Git push 自动构建，适合静态内容站 |

实现约束：

- 初始化项目时锁定主版本，避免文档中的框架范围和实际依赖漂移。
- 所有内容数据只在构建期解析；页面运行时不重新解析 Markdown。
- `draft: true` 内容不得进入首页、标签页、搜索索引、RSS 或 sitemap。
- 构建流程必须校验 slug 唯一性、必填字段和日期格式。

## 5. 视觉与交互设计

### 设计方向

整体风格为 **克制的工程师知识库**。保留终端和代码元素的气质，但不把整站做成强装饰性的命令行界面。视觉优先级是可读性、扫描效率和长期耐看。

关键词：

- 深色主题。
- 高对比文字。
- 稳定窄内容宽度。
- 清晰的信息层级。
- 少装饰，多内容。

### 色彩

```txt
background.primary   #0d1117  页面背景
background.surface   #161b22  导航、代码块、轻量面板
background.muted     #21262d  hover、分割、边框

text.primary         #f0f6fc  标题和重点内容
text.body            #c9d1d9  正文
text.muted           #8b949e  时间、描述、辅助信息
text.subtle          #6e7681  次级说明

accent.link          #58a6ff  链接
accent.success       #7ee787  已解决、成功状态
accent.warning       #f0883e  踩坑、警告
accent.special       #a78bfa  系列、精选
```

### 字体与排版

- 标题、导航、代码使用等宽字体：`JetBrains Mono`, `Fira Code`, `monospace`。
- 中文正文优先使用系统无衬线字体，避免长文阅读疲劳。
- 正文默认字号 `16px`，行高 `1.75`。
- 文章正文最大宽度约 `720px`。
- 代码块允许横向滚动，不在移动端压缩字号。

### 基础组件

- `SiteHeader`: 顶部导航，包含首页、文章、项目、About、搜索入口。
- `PostCard`: 文章列表项，展示类型、标题、摘要、日期、标签。
- `TagPill`: 标签筛选入口。
- `CodeBlock`: 文件名栏、行号、高亮行、复制按钮。
- `TableOfContents`: 文章目录，桌面端 sticky，移动端折叠。
- `ProjectCard`: 项目卡片，展示描述、技术栈、GitHub 和 Demo。
- `Callout`: 支持 note、tip、warning、danger。

## 6. 信息架构

```txt
/                         首页
/posts/[slug]             文章 / 踩坑日记详情
/tags                     标签总览
/tags/[tag]               标签筛选页
/projects                 项目列表
/projects/[slug]          项目详情
/about                    关于作者
/search                   搜索页
/rss.xml                  RSS Feed
/sitemap.xml              Sitemap
```

### 路由规则

- `articles` 和 `pitfalls` 共用 `/posts/[slug]`。
- `articles + pitfalls` 的 slug 必须全局唯一。
- `projects` 使用独立 `/projects/[slug]`，项目 slug 只需在项目集合内唯一。
- 标签 URL 使用 slug 化后的 tag，例如 `/tags/nextjs`。
- 所有详情页输出 canonical URL，避免重复索引。

## 7. 页面设计

### 首页 `/`

目标：让访问者快速知道作者是谁、最近在写什么、有哪些代表项目。

结构：

- 顶部导航。
- 简短个人介绍：姓名 / 角色 / 技术方向 / 联系入口。
- 最近内容列表，混合展示技术文章和踩坑日记。
- 侧栏或下方区域：精选项目、热门标签、精选文章。
- 分页或“加载更多”，MVP 推荐静态分页。

列表排序：

- 默认按 `date` 倒序。
- `updated` 只在卡片中展示，不参与默认排序。
- 精选内容通过 `featured: true` 单独展示。

### 文章详情 `/posts/[slug]`

目标：提供舒服、稳定、可复用的技术阅读体验。

结构：

- 标题、摘要、日期、更新时间、标签、阅读时长。
- 踩坑日记额外展示 `scenario`、`solved` 和 `tldr`。
- 正文 MDX。
- 桌面端左侧或右侧目录，移动端顶部折叠目录。
- 文末展示相关文章、上一页 / 下一页、返回标签入口。

交互：

- 代码块复制按钮。
- 标题锚点链接。
- TOC 当前阅读位置高亮。
- 外链默认新标签打开，并带可访问名称。

### 搜索页 `/search`

目标：在无后端的前提下快速定位内容。

结构：

- 搜索输入框。
- 类型过滤：全部、文章、踩坑、项目。
- 标签过滤。
- 结果列表展示标题、摘要、类型、日期、标签。
- 空状态展示热门标签和最近文章。

实现：

- 客户端加载 `/search-index.json`。
- 使用 fuse.js 在浏览器中搜索。
- 搜索状态写入 URL query，例如 `/search?q=react&type=article`。

### 项目页 `/projects`

目标：展示可验证的工程产出。

项目卡片展示：

- 项目名称、摘要、封面或截图。
- 技术栈。
- 项目状态：active、archived、experimental。
- GitHub、Demo、文章链接。

### About 页 `/about`

目标：提供比简历更自然、比文章页更直接的个人介绍。

内容模块：

- 简介。
- 当前关注方向。
- 技能栈。
- 工作 / 项目经历。
- 代表文章。
- 联系方式和社交链接。

About 页使用 React 组件维护，不走 MDX，保证结构稳定。

## 8. 内容模型

### 技术文章 `content/articles/`

```yaml
title: string
slug: string
description: string
date: string            # YYYY-MM-DD
updated?: string        # YYYY-MM-DD
tags: string[]
draft: boolean
featured?: boolean
series?: string
cover?: string
```

### 踩坑日记 `content/pitfalls/`

```yaml
title: string
slug: string
description?: string    # 缺省时使用 tldr
date: string            # YYYY-MM-DD
updated?: string        # YYYY-MM-DD
tags: string[]
draft: boolean
scenario: string
solved: boolean
tldr: string
rootCause?: string
```

### 项目 `content/projects/`

```yaml
title: string
slug: string
description: string
date: string            # YYYY-MM-DD
updated?: string        # YYYY-MM-DD
tags: string[]
featured: boolean
status: "active" | "archived" | "experimental"
stack: string[]
links:
  github?: string
  demo?: string
  article?: string
cover?: string
```

### 统一类型

```ts
type ContentType = "article" | "pitfall" | "project";

type PostListItem = {
  type: "article" | "pitfall";
  title: string;
  slug: string;
  url: `/posts/${string}`;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  featured?: boolean;
  readingTime: number;
  series?: string;
  scenario?: string;
  solved?: boolean;
  tldr?: string;
};
```

## 9. MDX 处理规范

### 支持能力

- GitHub Flavored Markdown。
- 代码块文件名。
- 行号。
- 高亮行。
- Callout。
- 表格。
- 图片。
- 标题锚点。
- 自动目录。

### 处理契约

- TOC 只收集 `h2` 和 `h3`。
- heading id 使用稳定 slugify 规则，避免标题修改造成无意义变化。
- 代码块 meta 支持：

````md
```ts filename="lib/posts.ts" {2,6-8}
export function getAllPosts() {}
```
````

- 复制按钮由客户端组件实现，但代码文本在构建期保留。
- 图片默认使用 `next/image` 包装；远程图片域名需要在配置中显式允许。

## 10. 搜索与索引

构建期生成 `public/search-index.json`：

```ts
type SearchDocument = {
  type: "article" | "pitfall" | "project";
  title: string;
  description: string;
  url: string;
  tags: string[];
  date: string;
  body: string;
};
```

规则：

- 不索引 draft 内容。
- `body` 去除代码块，避免搜索结果被代码噪声淹没。
- fuse.js 字段权重：`title` > `tags` > `description` > `body`。
- 搜索页首次聚焦输入框，但不得影响可访问性和浏览器返回行为。

## 11. SEO、Feed 与分享

每个公开页面必须生成：

- `title`。
- `description`。
- canonical URL。
- Open Graph metadata。
- Twitter card metadata。

文章详情页额外生成：

- `article:published_time`。
- `article:modified_time`。
- `article:tag`。

站点级输出：

- `/rss.xml`: 包含非 draft 的 articles 和 pitfalls。
- `/sitemap.xml`: 包含首页、标签页、文章页、项目页、About 页。
- `/robots.txt`: 允许索引公开页面，排除构建产物和无意义路径。

## 12. 可访问性与性能

### 可访问性

- 所有交互元素必须可键盘访问。
- `focus-visible` 有清晰样式。
- 代码复制按钮需要 aria-label。
- 外链需要明确可访问名称。
- 颜色对比度满足正文阅读要求。

### 性能

- 首页首屏避免加载搜索索引。
- 搜索索引只在搜索页加载。
- 图片使用明确宽高或 aspect ratio，避免布局跳动。
- 代码高亮在构建期完成，减少客户端 JavaScript。
- 非必要组件不做客户端组件。

## 13. 目录结构

```txt
blog/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── posts/[slug]/page.tsx
│   ├── tags/page.tsx
│   ├── tags/[tag]/page.tsx
│   ├── projects/page.tsx
│   ├── projects/[slug]/page.tsx
│   ├── about/page.tsx
│   ├── search/page.tsx
│   ├── rss.xml/route.ts
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   ├── mdx/
│   ├── post/
│   ├── project/
│   └── ui/
├── content/
│   ├── articles/
│   ├── pitfalls/
│   └── projects/
├── lib/
│   ├── content.ts
│   ├── mdx.ts
│   ├── search.ts
│   ├── seo.ts
│   └── tags.ts
├── public/
│   ├── images/
│   └── search-index.json
├── styles/
│   └── globals.css
├── velite.config.ts
└── package.json
```

## 14. 构建校验

构建时必须失败的情况：

- 必填 frontmatter 缺失。
- `date` 或 `updated` 不是 `YYYY-MM-DD`。
- `articles + pitfalls` 中 slug 重复。
- 项目集合中 slug 重复。
- 非 draft 内容缺少 `description` 或可替代摘要。
- 标签为空数组。
- 文章引用的本地图片不存在。

推荐额外校验：

- `updated` 不早于 `date`。
- 所有 tag 统一小写或统一展示映射。
- `cover` 图片有替代文本来源。

## 15. 实施计划

### Phase 1: 项目骨架

- 初始化 Next.js、TypeScript、Tailwind。
- 配置基础布局、设计 token 和全局样式。
- 接入 Velite，完成文章、踩坑、项目 schema。

### Phase 2: 内容浏览

- 实现首页文章流。
- 实现文章详情页。
- 实现标签页。
- 实现项目列表和项目详情。

### Phase 3: 内容增强

- 接入 Shiki 和 rehype-pretty-code。
- 实现 TOC、代码复制、Callout。
- 生成阅读时长和相关文章。

### Phase 4: 发现与分发

- 实现搜索页和搜索索引。
- 生成 RSS、sitemap、robots。
- 完善 SEO metadata 和分享图。

### Phase 5: 打磨与发布

- 补齐响应式样式。
- 检查可访问性。
- 检查性能和构建产物。
- 部署到 Vercel。

## 16. 验收标准

- 新增一篇文章后，不改代码即可在首页、标签页、RSS、sitemap 和搜索中出现。
- `draft: true` 的内容不会出现在任何公开入口。
- 桌面端和移动端文章页都能舒适阅读。
- 代码块支持文件名、行号、高亮行和复制。
- 搜索页能按关键词、类型和标签找到内容。
- 构建时能发现重复 slug 和错误 frontmatter。
- 所有公开页面都有基础 SEO metadata。
- 首页不加载搜索索引，文章页不加载无关客户端脚本。
