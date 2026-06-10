import { defineConfig, defineCollection, s } from "velite";

const articles = defineCollection({
  name: "Article",
  pattern: "articles/**/*.mdx",
  schema: s.object({
    title: s.string(),
    slug: s.string(),
    description: s.string(),
    date: s.string(),
    updated: s.string().optional(),
    tags: s.array(s.string()),
    draft: s.boolean().default(false),
    featured: s.boolean().default(false),
    series: s.string().optional(),
    cover: s.string().optional(),
  }),
});

const pitfalls = defineCollection({
  name: "Pitfall",
  pattern: "pitfalls/**/*.mdx",
  schema: s.object({
    title: s.string(),
    slug: s.string(),
    description: s.string().optional(),
    date: s.string(),
    updated: s.string().optional(),
    tags: s.array(s.string()),
    draft: s.boolean().default(false),
    scenario: s.string(),
    solved: s.boolean(),
    tldr: s.string(),
    rootCause: s.string().optional(),
  }),
});

const projects = defineCollection({
  name: "Project",
  pattern: "projects/**/*.mdx",
  schema: s.object({
    title: s.string(),
    slug: s.string(),
    description: s.string(),
    date: s.string(),
    updated: s.string().optional(),
    tags: s.array(s.string()),
    draft: s.boolean().default(false),
    featured: s.boolean().default(false),
    status: s.union([
      s.literal("active"),
      s.literal("archived"),
      s.literal("experimental"),
    ]),
    stack: s.array(s.string()),
    links: s.object({
      github: s.string().optional(),
      demo: s.string().optional(),
      article: s.string().optional(),
    }),
    cover: s.string().optional(),
  }),
});

export default defineConfig({
  root: "content",
  strict: true,
  collections: { articles, pitfalls, projects },
});
