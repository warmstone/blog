# 程序员个人博客 — 设计方案

**日期**: 2024-06-10
**状态**: 已修订（待实现验证）

---

## 1. 项目定位

综合型程序员个人品牌站点，四项核心职能：

- **技术文章** — 深度技术写作，主力内容
- **踩坑日记** — 问题排查记录，短小实用，带 TL;DR
- **项目展示** — 开源作品列表，链接 GitHub / 演示
- **求职名片** — About 页，技能、经历、联系方式

## 2. 技术栈

> 实现前需锁定具体版本。本文档中的 `14+` 表示设计基线，实际初始化项目时以当时最新稳定版为准，并在 `package.json` 中固定主版本。

| 层 | 选型 | 理由 |
|---|---|---|
| 框架 | Next.js 14+ (App Router) + TypeScript | App Router 支持 SSG/静态路由生成，Vercel 部署成熟 |
| 内容处理 | Velite + MDX | Zod 类型校验 frontmatter，构建时生成类型安全内容数据 |
| 样式 | Tailwind CSS | 原子化 CSS，暗黑主题定制方便 |
| 代码高亮 | Shiki (via rehype-pretty-code) | 构建时高亮，零运行时开销，主题可配 |
| 搜索 | 构建时搜索索引 + fuse.js | 客户端模糊搜索，无需后端 |
| 部署 | Vercel | Git push 自动部署，免费额度足够 |

## 3. 视觉风格

**终端暗黑极客风** — 全站等宽字体，深色唯一主题（无浅色切换），命令行元素点缀。

### 配色

```
背景:
  bg-primary:    #0d1117    页面底色
  bg-secondary:  #161b22    卡片/代码块背景
  bg-tertiary:   #21262d    边框/分割线

文字:
  text-primary:  #f0f6fc    标题
  text-secondary:#c9d1d9    正文
  text-muted:    #8b949e    辅助文字/日期
  text-subtle:   #484f58    最淡文字

强调:
  accent-blue:   #58a6ff    链接/主色调
  accent-green:  #7ee787    成功/提示符/标签
  accent-orange: #f0883e    警告/踩坑标记
  accent-purple: #a78bfa    特殊标记
```

### 字体

- 全局: `'JetBrains Mono', 'Fira Code', monospace`
- 全文使用等宽字体以强化终端气质；中文正文需额外校验阅读舒适度
- 正文建议 `16px` 起，行高 `1.75`，内容宽度控制在 `720px` 左右

### 组件风格

- 链接: 默认 accent-blue，hover 下划线
- 代码块: bg-secondary 底 + 顶部文件名栏 + 右上复制按钮 + 行号
- 代码块移动端横向滚动，不压缩代码字号
- 标签: 细边框胶囊，不同色区分
- 分割线: `1px solid #21262d`
- 按钮: 幽灵按钮，hover 变亮，focus-visible 显示清晰描边
- 终端 prompt 装饰: `$` `>` `#` 前缀，accent-green

## 4. 信息架构

```
/                   首页 — 文章列表（articles + pitfalls 混合，按日期倒序）
/posts/[slug]       文章详情 — 左 TOC + 中正文 + 代码增强
/projects           项目列表 — 卡片网格
/projects/[slug]    项目详情
/about              关于页 — 求职名片
/tags/[tag]         标签筛选页
/search             搜索页
/rss.xml            RSS 2.0 Feed
```

### 内容路由约定

- `articles` 与 `pitfalls` 共用 `/posts/[slug]` 详情路由。
- `slug` 在 `articles + pitfalls` 范围内必须全局唯一，构建时校验重复。
- 统一的文章列表项带 `type: "article" | "pitfall"` 字段，用于列表标记、详情页差异化渲染和 RSS 分类。
- `projects` 使用独立 `/projects/[slug]` 路由，slug 只需在项目集合内唯一。

### 首页布局

- **主内容区（左）**: 文章列表，踩坑文章带 warning 标记，分页
- **侧边栏（右）**: 个人卡片（头像 + 简介 + 社交链接）+ 标签云 + Featured 项目
- 移动端单栏，侧边栏移到底部

### 文章详情页布局

- 三栏：左 TOC（sticky） + 中间正文 + 大屏右侧留空
- 移动端单栏，TOC 折叠到顶部

## 5. 内容 Schema

### 技术文章 (`content/articles/`)

```yaml
title: string           # 文章标题
slug: string            # URL 标识
description: string     # SEO 描述 + 列表摘要
date: string            # YYYY-MM-DD
updated?: string        # 可选，更新日期
tags: string[]          # 标签
draft: boolean          # true = 不发布
series?: string         # 可选，系列标识
```

### 踩坑日记 (`content/pitfalls/`)

```yaml
title: string           # 标题
slug: string            # URL 标识，需与 articles 全局唯一
description?: string    # 可选 SEO 描述；缺省时使用 tldr
date: string            # YYYY-MM-DD
updated?: string        # 可选，更新日期
tags: string[]          # 标签
draft: boolean          # true = 不发布
scenario: string        # 踩坑场景（如 "本地开发环境"）
solved: boolean         # 是否已解决
tldr: string            # 一句话总结
```

### 项目 (`content/projects/`)

```yaml
title: string
slug: string
description: string
date: string
tags: string[]
featured: boolean       # 是否在首页侧边栏展示
links:
  github: string
  demo?: string
cover?: string          # 可选封面图路径，相对 public/ 或远程 URL
```

### 关于页

不走 MDX，用 React 组件直接写 — 技能、经历、联系方式等结构固定。

### 统一内容模型

构建后在应用层使用统一类型，避免页面直接感知多个内容目录：

```ts
type PostType = "article" | "pitfall";

type PostListItem = {
  type: PostType;
  title: string;
  slug: string;
  url: `/posts/${string}`;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  readingTime?: number;
  series?: string;
  scenario?: string;
  solved?: boolean;
  tldr?: string;
};
```

## 6. 数据流

```
开发者写 MDX 文件
       ↓
Velite (构建时):
  1. 读取 MDX 文件
  2. Zod 校验 frontmatter
  3. rehype-pretty-code / Shiki 处理代码高亮
  4. 生成 heading id 与 TOC 数据
  5. 输出类型安全的内容数据
  6. 生成搜索索引
  7. 输出 .d.ts 类型文件
       ↓
lib/posts.ts:
  - getAllPosts()       → 过滤 draft，按日期排序
  - getPost(slug)       → 单篇文章或踩坑日记
  - getPostsByTag(tag)  → 标签筛选
  - getAllTags()        → 标签聚合（带计数）
  - getFeaturedProjects() → 首页 Featured 项目
       ↓
Next.js 页面 → generateStaticParams() 预渲染所有页面
       ↓
Vercel: git push → 构建 → CDN 部署
```

### MDX 处理契约

- heading id 使用稳定 slugify 规则生成，TOC 只收集 `h2` 和 `h3`。
- TOC 数据结构：`{ depth: 2 | 3; value: string; id: string }[]`。
- 代码块 meta 支持 `filename`、`showLineNumbers`、`highlight`，由 rehype-pretty-code 解析。
- 复制按钮在客户端组件中实现，只接收构建后保留的原始代码文本。
- 页面渲染层只消费编译后的 MDX 内容和 TOC，不在运行时重新解析 markdown。

### 搜索索引契约

构建时输出轻量 JSON 索引，搜索页由客户端组件加载并交给 fuse.js：

```ts
type SearchDocument = {
  type: "article" | "pitfall" | "project";
  title: string;
  description: string;
  url: string;
  tags: string[];
  date: string;
  body: string;          // 去除代码块后的纯文本摘要或全文
};
```

- 默认搜索字段权重：`title > tags > description > body`。
- `draft: true` 内容不进入索引、RSS、标签页和首页列表。
- 搜索索引文件建议放在 `public/search-index.json` 或由 Velite 输出后复制到可静态访问路径。
- `lib/posts.ts` 只提供服务端内容查询；fuse.js 搜索逻辑放在 `/search` 的客户端组件中。

## 7. 功能清单

| 功能 | 实现方式 |
|------|---------|
| 标签分类 | Velite 标签聚合 + /tags/[tag] 页面 |
| RSS 订阅 | app/rss.xml/route.ts 生成 RSS 2.0，仅包含非 draft 的 articles + pitfalls |
| 全文搜索 | 构建静态索引 + fuse.js 客户端模糊搜索 |
| 代码高亮 | Shiki 构建时高亮 |
| 行号 + 文件名 | rehype-pretty-code 配置 |
| 一键复制 | MDX 自定义组件 |
| 文章目录 | rehype 插件生成 TOC，详情页组件渲染 |
| slug 校验 | 构建时校验 articles + pitfalls slug 全局唯一 |

## 8. 暂不包含

- 评论系统
- 深色/浅色切换
- 后台 CMS
- 自定义域名（先用 Vercel 免费域名）
- 访问统计

## 9. 目录结构

```
blog/
├── content/
│   ├── articles/           # 技术文章 MDX
│   ├── pitfalls/           # 踩坑日记 MDX
│   └── projects/           # 项目 MDX
├── app/
│   ├── (home)/
│   │   ├── page.tsx        # 首页
│   │   └── layout.tsx
│   ├── posts/[slug]/
│   │   └── page.tsx        # 文章详情
│   ├── projects/
│   │   ├── page.tsx        # 项目列表
│   │   └── [slug]/page.tsx # 项目详情
│   ├── about/page.tsx      # 关于页
│   ├── tags/[tag]/page.tsx # 标签筛选
│   ├── search/page.tsx     # 搜索页
│   ├── rss.xml/route.ts    # RSS feed
│   └── layout.tsx          # 根布局（暗黑主题）
├── components/             # UI 组件
├── lib/
│   ├── velite.ts           # Velite 工具
│   ├── posts.ts            # 文章查询
│   ├── search.ts           # 搜索索引类型与构建辅助
│   └── mdx-components.tsx  # MDX 自定义组件
├── velite.config.ts
└── public/
    └── search-index.json   # 构建生成，不手写
```
