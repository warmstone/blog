import fs from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";

const contentRoot = path.join(process.cwd(), "content");

/** Read raw MDX source from a content file path */
export function readMdxSource(
  collection: "articles" | "pitfalls" | "projects",
  slug: string,
): string {
  const dir = path.join(contentRoot, collection);
  // Find the file with matching slug by scanning the directory
  const files = fs.readdirSync(dir);
  const file = files.find((f) => f.endsWith(".mdx"));
  // Since we match by slug, we need to read all files and find the one with matching slug
  for (const filename of files) {
    if (!filename.endsWith(".mdx")) continue;
    const filePath = path.join(dir, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    // Extract slug from frontmatter
    const slugMatch = raw.match(/^---\n([\s\S]*?)\n---/);
    if (slugMatch) {
      const frontmatter = slugMatch[1];
      const fmSlug = frontmatter.match(/slug:\s*["']?([^"'\n]+)["']?/);
      if (fmSlug && fmSlug[1] === slug) {
        return raw;
      }
    }
  }
  throw new Error(`MDX file not found for slug "${slug}" in ${collection}`);
}

/** Compile and render MDX to React element */
export async function renderMdx(
  collection: "articles" | "pitfalls" | "projects",
  slug: string,
) {
  const source = readMdxSource(collection, slug);
  const result = await compileMDX({ source });
  return result.content;
}
