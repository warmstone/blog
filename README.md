# Warmstone Blog

一个基于 Next.js App Router、Velite、MDX 和 Tailwind CSS 的个人技术博客。内容以本地 MDX 文件维护，构建时生成文章页面、项目页面、标签页、搜索索引、RSS 和 sitemap。

## 快速开始

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

生产构建：

```bash
npm run build
```

本地预览生产构建：

```bash
npm run start
```

常用脚本：

| 命令 | 作用 |
|---|---|
| `npm run dev` | 先运行 `velite build`，再启动 Next.js 开发服务器 |
| `npm run build` | 构建内容、生成搜索索引、执行 Next.js 生产构建 |
| `npm run start` | 启动生产构建后的 Next.js 服务 |
| `npm run lint` | 运行 lint 脚本 |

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

## 项目结构

```txt
app/                         Next.js App Router 页面
components/                  UI、布局、MDX 渲染组件
content/
  articles/                  技术文章
  pitfalls/                  踩坑日记
  projects/                  项目介绍
lib/                         内容查询、MDX、搜索、标签工具
scripts/build-search.ts      构建搜索索引
velite.config.ts             内容 schema
public/search-index.json     构建生成的搜索索引，不手写
```

## 内容类型

博客目前有三类内容：

- **技术文章**：放在 `content/articles/`，用于完整技术写作。
- **踩坑日记**：放在 `content/pitfalls/`，用于问题排查、解决方案和 TL;DR。
- **项目介绍**：放在 `content/projects/`，用于展示开源项目、实验项目或作品集。

文章和踩坑日记共用 `/posts/[slug]` 路由；项目使用 `/projects/[slug]` 路由。

## 添加技术文章

在 `content/articles/` 下新建一个 `.mdx` 文件，例如：

```txt
content/articles/my-nextjs-notes.mdx
```

基础模板：

```mdx
---
title: "我的 Next.js 笔记"
slug: my-nextjs-notes
description: "记录一次 Next.js 项目实践中的关键取舍"
date: "2026-06-10"
updated: "2026-06-11"
tags: ["nextjs", "typescript", "frontend"]
draft: false
featured: false
series: "nextjs-practice"
cover: "/images/my-cover.png"
---

## 背景

正文内容写在这里。

## 方案

可以使用普通 Markdown，也可以使用 MDX 组件。
```

字段说明：

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | 是 | 文章标题 |
| `slug` | 是 | URL 标识，对应 `/posts/slug` |
| `description` | 是 | 首页摘要、SEO 描述、搜索摘要 |
| `date` | 是 | 发布日期，建议使用 `YYYY-MM-DD` |
| `updated` | 否 | 更新日期 |
| `tags` | 是 | 标签数组 |
| `draft` | 否 | `true` 时不会出现在公开页面、RSS、搜索和 sitemap |
| `featured` | 否 | 是否作为精选内容使用 |
| `series` | 否 | 系列标识 |
| `cover` | 否 | 封面图路径 |

## 添加踩坑日记

在 `content/pitfalls/` 下新建 `.mdx` 文件，例如：

```txt
content/pitfalls/docker-network-timeout.mdx
```

基础模板：

```mdx
---
title: "Docker 容器网络超时排查"
slug: docker-network-timeout
description: "记录一次 Docker 容器访问外网超时的排查过程"
date: "2026-06-10"
updated: "2026-06-11"
tags: ["docker", "network", "debugging"]
draft: false
scenario: "本地开发环境"
solved: true
tldr: "重置 Docker 网络并清理错误代理配置后恢复"
rootCause: "容器继承了已经失效的 HTTP_PROXY 配置"
---

## 现象

描述问题表现。

## 排查过程

记录排查步骤。

## 解决方案

写清楚最终怎么解决。
```

字段说明：

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | 是 | 日记标题 |
| `slug` | 是 | URL 标识，对应 `/posts/slug` |
| `description` | 否 | SEO 描述；不填时可用 `tldr` 作为摘要 |
| `date` | 是 | 发布日期 |
| `updated` | 否 | 更新日期 |
| `tags` | 是 | 标签数组 |
| `draft` | 否 | `true` 时不公开 |
| `scenario` | 是 | 踩坑场景，例如“本地开发环境” |
| `solved` | 是 | 是否已解决 |
| `tldr` | 是 | 一句话总结 |
| `rootCause` | 否 | 根因说明 |

## 添加项目

在 `content/projects/` 下新建 `.mdx` 文件，例如：

```txt
content/projects/my-cli-tool.mdx
```

基础模板：

```mdx
---
title: "My CLI Tool"
slug: my-cli-tool
description: "一个用于自动化日常任务的命令行工具"
date: "2026-06-10"
updated: "2026-06-11"
tags: ["nodejs", "cli", "automation"]
draft: false
featured: true
status: "active"
stack: ["Node.js", "TypeScript", "Commander"]
links:
  github: "https://github.com/yourname/my-cli-tool"
  demo: "https://example.com"
  article: "/posts/my-cli-tool"
cover: "/images/projects/my-cli-tool.png"
---

## 这是什么

介绍项目背景。

## 功能

- 功能一
- 功能二
```

字段说明：

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | 是 | 项目名称 |
| `slug` | 是 | URL 标识，对应 `/projects/slug` |
| `description` | 是 | 项目摘要 |
| `date` | 是 | 创建或发布日期 |
| `updated` | 否 | 更新日期 |
| `tags` | 是 | 标签数组 |
| `draft` | 否 | `true` 时不公开 |
| `featured` | 否 | `true` 时会出现在首页精选项目区域 |
| `status` | 是 | 只能是 `active`、`archived`、`experimental` |
| `stack` | 是 | 技术栈数组 |
| `links.github` | 否 | GitHub 地址 |
| `links.demo` | 否 | 在线演示地址 |
| `links.article` | 否 | 相关文章地址 |
| `cover` | 否 | 项目封面图路径 |

## 标签怎么使用

标签直接写在每个内容文件的 `tags` 数组里：

```yaml
tags: ["nextjs", "typescript", "blog"]
```

不需要单独创建标签文件。构建时会自动从所有已发布内容中聚合标签，并生成：

- `/tags` 标签总览页
- `/tags/[tag]` 标签详情页
- 搜索索引中的标签字段
- sitemap 中的标签 URL

建议规则：

- 标签尽量使用小写英文，例如 `nextjs`、`typescript`、`docker`。
- 多个单词使用短横线，例如 `apple-silicon`。
- 同一个概念保持同一种写法，不要混用 `js`、`javascript`、`JavaScript`。
- 标签不要太长，优先使用技术名、领域名、问题类型。

标签 URL 会自动做 slug 化处理。例如：

```txt
tags: ["apple-silicon"]
```

会生成：

```txt
/tags/apple-silicon
```

## 修改个人介绍

个人介绍页面在：

```txt
app/about/page.tsx
```

常改的位置：

- 页面 metadata：`metadata.title`、`metadata.description`
- 姓名：`Your Name`
- 角色：`Full-Stack Developer`
- 描述文字：`Description` 区域
- 技能栈：`Skills` 数组
- 经历：`Experience` 区域
- 联系方式：`Links` 区域
- 精选文章：`Selected posts` 区域

首页的简短介绍在：

```txt
app/page.tsx
```

可以修改首页第一屏的标题、简介、About / Projects 链接文案，以及侧边栏展示方式。

站点顶部品牌名在：

```txt
components/layout/SiteHeader.tsx
```

当前品牌文案是 `warmstone`，可以在这里替换成你的名字、昵称或站点名。

## MDX 写作能力

正文支持普通 Markdown 和部分 MDX 组件。

### 标题

```md
## 二级标题

### 三级标题
```

文章详情页会自动提取 `h2` 和 `h3` 生成目录。

### 代码块

支持文件名和高亮行：

````md
```ts filename="lib/example.ts" {2,4-6}
export function hello() {
  return "world";
}
```
````

代码块支持复制按钮、横向滚动和 Shiki 高亮。

### Callout

可以在 MDX 中使用：

```mdx
<Callout type="tip">
  这里是一条提示。
</Callout>
```

可用类型：

- `note`
- `tip`
- `warning`
- `danger`

## 发布前检查

新增或修改内容后，建议运行：

```bash
npm run build
```

这个命令会完成：

1. Velite 校验 frontmatter。
2. 生成 `.velite` 内容数据。
3. 生成 `public/search-index.json`。
4. 执行 Next.js 生产构建。

如果 frontmatter 字段缺失、类型错误、`status` 写错，构建会失败。

## 草稿机制

三类内容都支持：

```yaml
draft: true
```

草稿不会进入：

- 首页列表
- 文章详情静态参数
- 标签页
- 项目页
- 搜索索引
- RSS
- sitemap

写作中可以先设置 `draft: true`，准备发布时改成 `draft: false`。

## URL 与 slug 规则

`slug` 决定页面 URL：

```yaml
slug: my-post
```

文章和踩坑日记：

```txt
/posts/my-post
```

项目：

```txt
/projects/my-post
```

建议：

- 只使用小写英文、数字和短横线。
- 不要使用空格。
- 不要频繁修改已经发布的 slug，否则旧链接会失效。
- 文章和踩坑日记的 slug 应保持唯一。

## 部署

项目适合部署到 Vercel。通常只需要连接 GitHub 仓库，设置构建命令：

```bash
npm run build
```

站点 URL 建议通过环境变量配置：

```txt
SITE_URL=https://your-domain.com
```

`SITE_URL` 会影响 sitemap 和 RSS 中生成的绝对链接。
