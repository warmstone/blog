# 博客样式设计 v2 — Notion 温暖极简方向

**创建日期**: 2026-06-10
**状态**: 设计文档，已根据评审修订
**基于版本**: 当前 main 分支 (Phase 5 完成后)
**参考来源**: Notion Design System + 当前博客 v1 设计

---

## 1. 设计哲学

从 v1 的「克制的工程师知识库」演进到 v2 的「有温度的技术写作空间」。

核心转变：

| 维度 | v1 (当前) | v2 (Notion 方向) |
|------|-----------|------------------|
| 色调 | 冷蓝灰暗色 `#0d1117` | 温暖暗色 `#191919` + 纸白 `#faf8f5` 可选 |
| 标题字体 | 全等宽 JetBrains Mono | 无衬线 Inter 600-700，保留等宽做代码标签 |
| 装饰语言 | 终端命令式 (`$ ls`, `$ whoami`) | 极简克制，仅保留 1-2 处终端元素作为彩蛋 |
| 边框 | 实色 `#21262d` 1px | 半透明 whisper `rgba(255,255,255,0.06)` + 多层阴影 |
| 颜色数量 | 4 种强调色 | 2 种强调色 + 暖灰体系 |
| 圆角 | 几乎无（代码块 0px） | 卡片 8-12px，标签 9999px 药丸 |
| 间距 | 紧凑 | 宽松呼吸感 |

关键词：**温暖、安静、像纸、可长时间阅读**。

---

## 2. 色彩体系

### 核心思路

Notion 的灰色不是冷灰（#888, #999），而是有黄褐底色的**暖灰**。暗色模式下同理：不是纯黑，而是带暖底色的深灰。

### 暗色模式（默认，对齐 v1 的暗色偏好）

> 实现约束：当前项目使用 Tailwind CSS v4 `@theme` 生成 `bg-bg-*`、`text-text-*`、`text-accent-*` 等工具类。因此 v2 只替换现有 `--color-*` token 的色值，不改 token 命名，避免大面积 class rename。

```txt
/* 背景层级 */
--color-bg-primary:    #191919     /* 页面根背景 — 不纯黑，有微暖底色 */
--color-bg-surface:    #232323     /* 卡片、导航、代码块表面 */
--color-bg-elevated:   #2a2a2a     /* hover、浮层 */
--color-bg-muted:      #2f2f2f     /* 分割线、次要背景 */

/* 文字层级 */
--color-text-primary:  #f0ece6     /* 标题和重点 — 暖白，非冷白 #fff */
--color-text-body:     #c4bfb6     /* 正文 — 暖灰，非冷灰 #c9d1d9 */
--color-text-muted:    #8a857c     /* 辅助信息 — 暖褐色调，AA 级可读 */
--color-text-subtle:   #756f66     /* 弱文字，仅用于装饰/辅助，不能承载关键信息 */

/* 强调色 — 只保留两种 */
--color-accent-link:    #5b8def    /* 链接、主要交互 — 柔和蓝 */
--color-accent-warning: #e9b143    /* 踩坑、警告、精选 — 温暖琥珀 */

/* 语义色 */
--color-accent-success: #5aab7a    /* 已解决、成功 */
--color-accent-danger:  #c75a5a    /* 危险 */
--color-accent-special: #8b7ec8    /* 系列、精选 */
```

### 可访问性约束

- `--color-text-body` 与 `--color-text-muted` 可用于正文、元信息、按钮、导航等可读文本。
- `--color-text-subtle` 只用于非关键信息，例如装饰性命令提示、分隔说明、空状态弱提示；不得用于正文、链接、按钮或导航。
- 所有正文、导航、按钮、表单、标签文字必须满足 WCAG AA 普通文本对比度。
- 如果某个 token 在 `--color-bg-surface` 上对比度不足，组件应改用更高一级文字色，而不是降低字号或字重。

### 设计 token 对照表

| 用途 | v1 值 | v2 值 | 变化原因 |
|------|-------|-------|---------|
| 页面背景 | `#0d1117` | `#191919` | 提亮 + 加暖底色 |
| 表面背景 | `#161b22` | `#232323` | 更柔和 |
| 标题文字 | `#f0f6fc` | `#f0ece6` | 暖白替代冷白 |
| 正文文字 | `#c9d1d9` | `#c4bfb6` | 暖灰替代冷灰 |
| 链接 | `#58a6ff` | `#5b8def` | 更柔和 |
| 踩坑/警告 | `#f0883e` | `#e9b143` | 琥珀色更暖 |

### 可选：添加浅色模式

作为未来扩展，提供阅读器级别的浅色模式：

```txt
--color-bg-primary:    #faf8f5     /* 暖白纸色 */
--color-bg-surface:    #ffffff     /* 卡片 */
--color-bg-elevated:   #f5f2ed     /* hover */
--color-bg-muted:      #ede8e0     /* 分割线 */

--color-text-primary:  #1a1815     /* 近乎纯黑但保留暖底 */
--color-text-body:     #3d3830     /* 正文 */
--color-text-muted:    #6b6358     /* 辅助 */
--color-text-subtle:   #948c80     /* 最弱 */

--color-accent-link:    #3b6fd4    /* 链接 */
--color-accent-warning: #c4861d    /* 警告 */
```

浅色模式实现方式：CSS `prefers-color-scheme` 或手动切换（后续版本）。

---

## 3. 字体与排版

### 核心变化

v1 的全站等宽 → v2 的**有层次的双字体系统**。

```
标题/导航：Inter (sans-serif) — 温暖、可读
正文：     Inter (sans-serif) — 长时间阅读舒适
代码/标签：JetBrains Mono (monospace) — 技术身份感
```

### 字体加载

使用 Next.js 字体方案，不在 HTML 中直接引入 Google Fonts `<link>`。

推荐实现：

```ts
// app/layout.tsx
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
```

```css
--font-sans: var(--font-inter), system-ui, -apple-system, "Noto Sans SC", sans-serif;
--font-mono: var(--font-jetbrains-mono), "Fira Code", monospace;
```

如果部署环境或访问地区对 Google Fonts 不稳定，可以改用本地字体文件并通过 `next/font/local` 加载；文档中的字体族名称保持不变。

### 字号层级

| 角色 | 字体 | 大小 | 字重 | 行高 | 字距 | 说明 |
|------|------|------|------|------|------|------|
| 首页标题 h1 | Inter | 28px | 700 | 1.2 | normal / -0.2px | 页面主标题 |
| 文章标题 h1 | Inter | 32px | 700 | 1.2 | normal / -0.3px | 文章详情大标题 |
| 文章 h2 | Inter | 20px | 600 | 1.3 | normal | 文中二级标题 |
| 文章 h3 | Inter | 17px | 600 | 1.35 | normal | 文中三级标题 |
| 正文 | Inter | 16px | 400 | 1.75 | normal | 阅读正文 |
| 导航/按钮 | Inter | 14px | 500 | 1.5 | normal | UI 文本 |
| 元信息 | Inter | 13px | 400 | 1.5 | normal | 日期、阅读时长 |
| 标签 | JetBrains Mono | 12px | 400 | 1.4 | 0.3px | 标签药丸 |
| 代码 | JetBrains Mono | 14px | 400 | 1.6 | normal | 代码块和行内代码 |
| 终端彩蛋 | JetBrains Mono | 13px | 400 | 1.5 | normal | 仅首页 1-2 处 |

### 排版原则

1. **标题不用等宽** — Inter 600-700 比等宽更适合中文+英文混排的标题
2. **正文行高 1.75** — 比 v1 保持的 1.75 不变，这是阅读舒适度的底线
3. **等宽收窄使用范围** — 只在代码、标签、终端彩蛋中使用等宽
4. **负字距只是可选微调** — 中文+英文混排优先保持 `letter-spacing: normal`；如果视觉上过松，可在桌面端标题使用不超过 `-0.3px` 的微调

---

## 4. 组件重设计

### 4.1 SiteHeader — 顶部导航

**v1 问题**：
- `~ $ whoami█` 品牌标识对非技术读者太冷
- 全等宽导航视觉上像命令行

**v2 方案**：

```
┌──────────────────────────────────────────────┐
│  warmstone    Blog  Projects  Tags  About    │
│                                          [🔍]│
└──────────────────────────────────────────────┘
```

- 品牌名用 Inter 600 字重，不用等宽
- 移除闪烁光标 `█`
- 导航链接用 Inter 14px/500
- 当前页 subtle 下划线标记
- 底部边框：`1px solid rgba(255,255,255,0.06)` whisper 边框
- 背景半透明 + backdrop-blur（sticky 时）

实现说明：
- 当前 `SiteHeader` 是 server component。若需要当前页高亮，推荐拆出 `HeaderNav.client.tsx`，仅导航列表使用 `usePathname()`，品牌和 skip link 继续留在 server component。
- 如果不想增加 client component，v2 MVP 可暂时不做当前页高亮，只保留 hover/focus 样式。
- Search 入口可以继续作为文字链接，图标按钮作为后续微调，不强制引入图标库。

### 4.2 PostCard — 文章卡片

**v1 问题**：
- 等宽标题 + 蓝色链接，像文档目录
- `border-b` 实线分隔，缺少层次感

**v2 方案**：

```
┌────────────────────────────────────────────────┐
│  Jun 10, 2026  ·  5 min read  ·  ⚠ pitfall    │
│                                                │
│  如何定位 Docker Desktop 在 M1 上的内存泄漏     │
│  本文记录了一次生产环境的内存泄漏排查过程...     │
│                                                │
│  [docker] [macos] [debugging]                  │
└────────────────────────────────────────────────┘
```

关键变化：
- 标题用 Inter 18px/600，颜色用 `text-text-primary`（暖白），**不用蓝色链接色**
- 摘要用 Inter 14px/400，颜色 `text-text-muted`，`line-clamp-2`
- 卡片背景：默认透明，hover 时 `bg-bg-surface` + 微弱阴影
- 分隔：卡片之间用 `padding-bottom` 间距代替实线边框
- 标签：药丸形状 9999px，暖色系
- 卡片整体有 12px 圆角

### 4.3 TagPill — 标签药丸

**v1 问题**：4 种颜色（蓝绿橙紫），视觉噪音

**v2 方案**：

改为**暖色单系**，只区分两类：
- **普通标签**：`bg-bg-muted` 背景 + `text-text-muted` 文字
- **活跃/选中标签**：`bg-accent-link/15` 背景 + `text-accent-link` 文字

```css
.tag-pill {
  border-radius: 9999px;
  padding: 2px 10px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.3px;
  background: var(--color-bg-muted);
  color: var(--color-text-muted);
  border: 1px solid rgba(255,255,255,0.05);
}
.tag-pill:hover {
  background: var(--color-bg-elevated);
  color: var(--color-text-body);
}
.tag-pill.active {
  background: rgba(91,141,239,0.15);
  color: var(--color-accent-link);
  border-color: rgba(91,141,239,0.3);
}
```

不再使用哈希计算颜色变体 — 从 4 种变 1 种，减少视觉噪音。

### 4.4 CodeBlock — 代码块

**v1 问题**：
- 直角无圆角，过于硬朗
- 实色边框

**v2 方案**：

```
┌─ type ─────────── filename.ts ────── [Copy] ─┐
│ fn main() {                                   │
│   println!("hello");                          │
│ }                                             │
└───────────────────────────────────────────────┘
```

- 圆角：6px（保留一定锐度但不再全直角）
- 边框：`1px solid rgba(255,255,255,0.06)`，Tailwind 中可先用 `border-white/6` 或继续使用 `border-bg-muted`
- 头栏背景略深于代码区
- 保持 v1 的功能：文件名、语言标签、复制按钮、行号

### 4.5 Callout — 提示框

**v1 问题**：左边框太粗（4px），颜色过于饱和

**v2 方案**：

```
┌──────────────────────────────────────────┐
│  ℹ  Note: This is an important message   │
└──────────────────────────────────────────┘
```

- 左边框改为 2px
- 背景透明度降低（bg/accent/3 替代 /5）
- 圆角 6px
- 图标缩小，保持安静

### 4.6 文章正文排版

**v1 问题**：
- h2/h3 用等宽，视觉上像 README 而非博客
- 标题下方有 `border-bottom` 分割线，像文档目录

**v2 方案**：

- h2/h3 用 Inter，不再用等宽
- 移除标题下分割线
- h2 上方间距增大到 3rem，创造「章节感」
- bold 文本用 `--color-text-primary` 暖白色而不是默认 inherit
- blockquote 左边框从 3px 减到 2px，从 `--color-accent-warning` 改为 `--color-bg-muted`
- 链接下划线用 `text-underline-offset: 3px`，hover 颜色变为 `--color-text-primary`

### 4.7 首页 — 个人介绍区

**v1 问题**：
- `$ whoami` 标题 + 命令行式侧边栏（`$ ls tags/`、`$ cat featured-projects`）
- 终端元素过多

**v2 方案**：

只在**一个地方**保留终端彩蛋 — 首页的微小标签：

```
warmstone                                    [Blog] [Projects] [Tags] [About]
──────────────────────────────────────────────────────────────────────

Full-Stack 开发者，专注于 Web 性能和系统编程。
偶尔写点 Golang 和 Rust。这里记录技术思考、踩坑经历和项目实践。

→ About  → Projects

$ ls -lt ./posts/ | head -5          ← 仅保留这一处
─────────────────────────────────────

[文章卡片 1]
[文章卡片 2]
...
```

侧边栏：
```
标签
[docker] [golang] [rust] [nextjs] [debugging]
→ View all

精选项目
▸ nft-market-contract
▸ blog-engine
```

- 侧边栏标题用 Inter 13px/500 + `text-text-muted`，不用 `$ ls tags/`
- 标签用新的单色药丸样式
- 侧边栏整体间距加大

---

## 5. 布局微调

### 间距

| 区域 | v1 | v2 | 原因 |
|------|----|----|------|
| 首页上下内边距 | `py-12` (48px) | `py-16` (64px) | 更多呼吸感 |
| 文章卡片间距 | `py-6` (24px) | `py-8` (32px) | 拉开章节 |
| 段落间距 | `mb-5` (20px) | `mb-6` (24px) | 更宽松 |
| 侧边栏与内容间距 | `gap-8` (32px) | `gap-12` (48px) | 不拥挤 |

### 最大宽度

- 首页/列表页：`max-w-5xl` (1024px)，v1 的 `max-w-6xl` (1152px) 略宽
- 文章正文：保持 `max-w-[720px]`
- 代码块：不限制宽度，允许横向滚动

---

## 6. 暗色浅色双模式（可选后续版本）

在 CSS 中通过 `prefers-color-scheme` 或手动 class 切换：

```css
:root {
  color-scheme: dark;
  /* 暗色 token */
}

:root.light {
  color-scheme: light;
  /* 浅色 token */
}
```

浅色模式的暖纸色调参考第 2 节。MVP 阶段先只做暗色，浅色作为 v2.1。

---

## 7. 改动清单

按优先级排列，每项可独立实施：

### 高优先级（视觉影响最大）

1. **色彩重构** — 全部 token 从冷灰换暖灰
   - 影响文件：`app/globals.css`（`@theme` 块）
   - 改动量：~30 行，保留 `--color-*` token 命名，只替换色值

2. **字体策略** — 标题从等宽换 Inter
   - 影响文件：`app/layout.tsx`（`next/font`）、`app/globals.css`（字体规则）、所有页面组件
   - 改动量：~50 行

3. **TagPill 简化** — 移除 4 色变体，改为单系
   - 影响文件：`components/ui/TagPill.tsx`
   - 改动量：~20 行

### 中优先级

4. **PostCard 重设** — 卡片化 + 暖色
   - 影响文件：`components/post/PostCard.tsx`
   - 改动量：~30 行

5. **SiteHeader 去终端化** — 品牌名 + 导航简化
   - 影响文件：`components/layout/SiteHeader.tsx`，可选新增 `components/layout/HeaderNav.client.tsx`
   - 改动量：~20 行

6. **文章内页排版** — h2/h3 换字体、去分割线
   - 影响文件：`app/globals.css`（`.prose-custom` 块）、`app/posts/[slug]/page.tsx`
   - 改动量：~40 行

7. **首页去终端化** — 仅保留一处 `$ ls`
   - 影响文件：`app/page.tsx`
   - 改动量：~20 行

### 低优先级（锦上添花）

8. **CodeBlock 微调** — 圆角 + whisper 边框
   - 影响文件：`components/mdx/CodeBlock.tsx`
   - 改动量：~10 行

9. **Callout 微调** — 更细的边框 + 更淡的背景
   - 影响文件：`components/mdx/Callout.tsx`
   - 改动量：~10 行

10. **搜索页/其他页面** — 字体和 token 跟进
    - 影响文件：`app/search/`、`app/tags/`、`app/projects/`、`app/about/`
    - 改动量：各 ~10 行

---

## 8. 不做的事

- ❌ 不加浅色/暗色切换按钮（v2.1 考虑）
- ❌ 不改内容模型（Velite schemas 不变）
- ❌ 不改路由结构
- ❌ 不加复杂动画；允许 hover/focus 使用 150ms 以内的颜色、背景、阴影过渡
- ❌ 不加评论系统
- ❌ 不改代码高亮主题（Shiki 主题后续单独配置）

---

## 9. 验收标准

改完后应该：
- 打开首页不再感觉像在看 GitHub README
- 能连续读一篇文章 10 分钟不觉得累
- 非技术朋友打开后说「看起来挺舒服的」
- 核心阅读指标不退化：正文 16px/1.75 保持、对比度满足 WCAG AA、代码块可读性不变
- Tailwind 类名不大规模重命名，现有 `bg-bg-*`、`text-text-*`、`text-accent-*` 继续可用
- Header 当前页高亮如果启用，应只让导航子组件 client 化，不把整站 layout 转成 client component
