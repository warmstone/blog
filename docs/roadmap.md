# 博客后续完善 Roadmap

**创建日期**: 2026-06-10  
**状态**: 待实施  
**用途**: 记录博客后续可以持续完善的方向，作为后续开发任务池。

---

## 1. 优先级总览

### P0: 最值得优先做

- 个人信息真实化。
- 内容模板。
- 相关文章 / 上一篇下一篇。
- 搜索正文索引增强。
- SEO 完善。

### P1: 阅读体验提升

- 文章目录滚动高亮。
- 移动端 TOC。
- 代码块体验增强。
- 浅色模式。

### P2: 工程质量与自动化

- 内容校验加强。
- 新内容生成脚本。
- GitHub Actions 自动检查。

---

## 2. 个人信息真实化

### 目标

把当前占位内容改成真实的个人品牌信息，让站点从 demo 状态变成可公开访问的个人主页。

### 涉及文件

- `app/about/page.tsx`
- `app/page.tsx`
- `components/layout/SiteHeader.tsx`

### 任务清单

- [ ] 替换 About 页姓名、职位、简介。
- [ ] 替换首页 intro 文案。
- [ ] 替换 Header 品牌名。
- [ ] 更新技能栈。
- [ ] 更新工作 / 项目经历。
- [ ] 更新 GitHub、邮箱、社交链接。
- [ ] 更新精选文章链接。

### 验收标准

- 首页第一屏能清楚说明“我是谁、关注什么、这里写什么”。
- About 页不再包含 `Your Name`、`SomeCompany`、`hi@example.com` 等占位内容。
- 所有外链可访问，邮箱地址正确。

---

## 3. 内容模板

### 目标

降低写作成本，避免每次新增内容时忘记 frontmatter 字段。

### 建议新增文件

```txt
templates/article.mdx
templates/pitfall.mdx
templates/project.mdx
```

### 任务清单

- [ ] 新增技术文章模板。
- [ ] 新增踩坑日记模板。
- [ ] 新增项目模板。
- [ ] 在 README 中补充模板使用方式。

### 验收标准

- 复制模板后，只需要修改 frontmatter 和正文即可新增内容。
- 模板中的字段与 `velite.config.ts` 保持一致。

---

## 4. 相关文章与上一篇 / 下一篇

### 目标

提升文章之间的流动性，让读者读完一篇后可以继续探索相关内容。

### 建议实现

- 根据相同 tag 计算相关文章。
- 根据发布时间计算上一篇 / 下一篇。
- 在文章详情页底部展示推荐。

### 涉及文件

- `lib/content.ts`
- `app/posts/[slug]/page.tsx`
- 可选新增 `components/post/RelatedPosts.tsx`

### 任务清单

- [ ] 实现 `getRelatedPosts(slug)`。
- [ ] 实现 `getAdjacentPosts(slug)`。
- [ ] 文章底部展示相关文章。
- [ ] 文章底部展示上一篇 / 下一篇。

### 验收标准

- 相关文章优先来自相同 tag。
- 当前文章不会推荐自己。
- draft 内容不会进入推荐。

---

## 5. 搜索正文索引增强

### 目标

让搜索不仅能搜标题、摘要、标签，也能搜正文内容。

### 当前状态

搜索索引由 `scripts/build-search.ts` 调用 `lib/search.ts` 生成。文章正文目前没有完整进入索引。

### 建议实现

- 从 MDX 中剥离 frontmatter。
- 移除代码块，降低代码噪声。
- 移除 JSX 标签或只保留其中纯文本。
- 将正文纯文本写入 `body` 字段。

### 涉及文件

- `lib/search.ts`
- `lib/mdx.ts`
- `scripts/build-search.ts`

### 任务清单

- [ ] 实现 MDX 纯文本提取工具。
- [ ] 文章、踩坑、项目都写入正文摘要或全文。
- [ ] 控制搜索索引体积。
- [ ] 检查搜索页加载性能。

### 验收标准

- 搜索正文中出现的关键词可以命中文章。
- 代码块内容不会大量污染搜索结果。
- 首页不会加载搜索索引，只有搜索页加载。

---

## 6. SEO 完善

### 目标

提升搜索引擎和社交分享效果。

### 任务清单

- [ ] 为每篇文章生成 canonical URL。
- [ ] 为文章页补充更完整的 Open Graph metadata。
- [ ] 增加 Twitter card metadata。
- [ ] 增加文章 JSON-LD 结构化数据。
- [ ] 规划默认 OG 图片。
- [ ] README 中补充 `SITE_URL` 的部署配置说明。

### 涉及文件

- `app/layout.tsx`
- `app/posts/[slug]/page.tsx`
- `app/projects/[slug]/page.tsx`
- `app/sitemap.ts`
- `app/rss.xml/route.ts`
- 可选新增 `lib/seo.ts`

### 验收标准

- 文章页源码包含 canonical URL。
- 分享到社交平台时标题、描述、图片正确。
- sitemap 和 RSS 中使用真实站点域名。

---

## 7. 文章目录滚动高亮

### 目标

让桌面端 TOC 能随阅读进度高亮当前章节。

### 建议实现

- 新增 client 组件监听 heading 进入视口。
- 使用 `IntersectionObserver`。
- 只高亮 `h2` / `h3` 对应目录项。

### 涉及文件

- `app/posts/[slug]/page.tsx`
- 可选新增 `components/post/TableOfContents.client.tsx`

### 验收标准

- 滚动文章时，TOC 当前章节高亮。
- 无 TOC 的短文不渲染空目录。
- 不影响首屏静态渲染。

---

## 8. 移动端 TOC

### 目标

改善移动端长文导航体验。

### 建议实现

- 文章标题下方展示折叠式目录。
- 默认收起。
- 点击目录项后跳转到对应 heading。

### 验收标准

- 小屏幕下可以访问目录。
- 目录不会遮挡正文。
- 没有 TOC 时不显示入口。

---

## 9. 代码块体验增强

### 目标

让技术文章中的代码更易读、更好复制。

### 任务清单

- [ ] 复制成功状态更精致。
- [ ] 文件名解析更稳定。
- [ ] 行号显示。
- [ ] 高亮行样式更明显。
- [ ] 长代码块移动端横向滚动保持稳定。

### 涉及文件

- `components/mdx/CodeBlock.tsx`
- `lib/mdx.ts`
- `app/globals.css`

### 验收标准

- 代码块支持文件名、行号、高亮行和复制。
- 移动端代码不会挤压布局。
- 复制按钮有可访问名称。

---

## 10. 浅色模式

### 目标

在当前暖暗色主题之外，提供适合白天阅读的暖纸色浅色模式。

### 建议实现

- 先支持系统偏好 `prefers-color-scheme`，再考虑手动切换。
- 将主题 token 收敛在 `app/globals.css`。
- 手动切换时持久化到 localStorage。

### 涉及文件

- `app/globals.css`
- `app/layout.tsx`
- 可选新增 `components/theme/ThemeToggle.client.tsx`

### 验收标准

- 暗色和浅色都满足正文对比度要求。
- 切换主题时无明显闪烁。
- 代码块在两种主题下都可读。

---

## 11. 内容校验加强

### 目标

把容易出错的内容规范前置到构建期。

### 建议校验

- `articles + pitfalls` slug 全局唯一。
- `projects` slug 集合内唯一。
- `updated` 不早于 `date`。
- tags 统一小写。
- tags 非空。
- 本地图片路径存在。
- `SITE_URL` 在生产环境中必须配置。

### 涉及文件

- `velite.config.ts`
- 可选新增 `scripts/validate-content.ts`

### 验收标准

- 内容错误会让 `npm run build` 失败。
- 错误信息能指出具体文件和字段。

---

## 12. 新内容生成脚本

### 目标

通过命令快速创建带日期和 frontmatter 的 MDX 文件。

### 建议命令

```bash
npm run new:article
npm run new:pitfall
npm run new:project
```

### 建议实现

- 新增 `scripts/new-content.ts`。
- 根据类型选择模板。
- 自动填入当前日期。
- 根据标题生成 slug。

### 验收标准

- 命令执行后生成可通过 Velite 校验的 `.mdx` 文件。
- 如果 slug 已存在，命令应失败并提示。

---

## 13. GitHub Actions 自动检查

### 目标

每次 push 或 PR 自动验证项目能构建。

### 建议工作流

```txt
.github/workflows/ci.yml
```

检查内容：

- `npm ci`
- `npx tsc --noEmit`
- `npm run build`

### 验收标准

- PR 中能看到 CI 状态。
- 构建失败时阻止合并。

---

## 14. 推荐实施顺序

1. 个人信息真实化。
2. 内容模板。
3. 内容校验加强。
4. 新内容生成脚本。
5. 相关文章 / 上一篇下一篇。
6. 搜索正文索引增强。
7. SEO 完善。
8. TOC 高亮和移动端 TOC。
9. 代码块体验增强。
10. 浅色模式。
11. GitHub Actions。

这个顺序优先解决“能不能长期维护”和“公开访问是否可信”，再逐步增强阅读体验。
