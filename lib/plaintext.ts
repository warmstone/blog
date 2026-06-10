import fs from "fs";
import path from "path";

const contentRoot = path.join(process.cwd(), "content");

/** Find all MDX files recursively in a directory */
function findMdxFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return findMdxFiles(entryPath);
    return entry.isFile() && entry.name.endsWith(".mdx") ? [entryPath] : [];
  });
}

/** Read raw MDX source from a content file path */
export function readMdxSource(
  collection: "articles" | "pitfalls" | "projects",
  slug: string,
): string {
  const dir = path.join(contentRoot, collection);
  const files = findMdxFiles(dir);
  const namedFile = files.find(
    (filePath) => path.basename(filePath) === `${slug}.mdx`,
  );
  if (namedFile) return fs.readFileSync(namedFile, "utf-8");

  for (const filePath of files) {
    const raw = fs.readFileSync(filePath, "utf-8");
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

/** Extract plain text from raw MDX source for search indexing.
 *  Strips frontmatter, code blocks, JSX tags, and Markdown syntax. */
export function extractPlainText(rawMdx: string, maxLength = 2000): string {
  let text = rawMdx;

  // 1. Strip frontmatter (first --- to second ---)
  text = text.replace(/^---\n[\s\S]*?\n---\n?/, "");

  // 2. Strip fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, " ");

  // 3. Keep inline code text searchable while removing markdown backticks.
  text = text.replace(/`([^`]+)`/g, "$1");

  // 4. Strip JSX opening/closing tags (preserves inner text)
  text = text.replace(/<\/?[A-Z][A-Za-z]*\b[^>]*>/g, " ");

  // 5. Strip HTML tags
  text = text.replace(/<[^>]+>/g, " ");

  // 6. Strip Markdown link syntax, keep text: [text](url) → text
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");

  // 7. Strip image syntax: ![alt](url) → alt
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");

  // 8. Strip remaining Markdown formatting characters
  text = text.replace(/[*_~#>|`]/g, " ");

  // 9. Collapse whitespace
  text = text.replace(/\s+/g, " ").trim();

  // 10. Truncate
  if (text.length > maxLength) {
    text = text.slice(0, maxLength);
  }

  return text;
}
