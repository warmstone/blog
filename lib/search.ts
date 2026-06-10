import fs from "fs";
import path from "path";
import { readMdxSource, extractPlainText } from "./plaintext";
import type { Article, Pitfall, Project } from "./content";

type SearchDocument = {
  type: "article" | "pitfall" | "project";
  title: string;
  description: string;
  url: string;
  tags: string[];
  date: string;
  body: string;
};

/** Generate search index JSON and write to public/ */
export function buildSearchIndex(
  articles: Article[],
  pitfalls: Pitfall[],
  projects: Project[],
) {
  const docs: SearchDocument[] = [];

  for (const a of articles) {
    if (a.draft) continue;
    docs.push({
      type: "article",
      title: a.title,
      description: a.description,
      url: `/posts/${a.slug}`,
      tags: a.tags,
      date: a.date,
      body: extractPlainText(readMdxSource("articles", a.slug)),
    });
  }

  for (const p of pitfalls) {
    if (p.draft) continue;
    docs.push({
      type: "pitfall",
      title: p.title,
      description: p.description ?? p.tldr ?? "",
      url: `/posts/${p.slug}`,
      tags: p.tags,
      date: p.date,
      body: extractPlainText(readMdxSource("pitfalls", p.slug)),
    });
  }

  for (const proj of projects) {
    if (proj.draft) continue;
    docs.push({
      type: "project",
      title: proj.title,
      description: proj.description,
      url: `/projects/${proj.slug}`,
      tags: proj.tags,
      date: proj.date,
      body:
        extractPlainText(readMdxSource("projects", proj.slug)) +
        " " +
        proj.stack.join(" "),
    });
  }

  const outputPath = path.join(process.cwd(), "public", "search-index.json");
  fs.writeFileSync(outputPath, JSON.stringify(docs), "utf-8");
  console.log(`[search] wrote ${docs.length} documents to search-index.json`);
}
