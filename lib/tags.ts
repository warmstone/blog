export function tagToSlug(tag: string): string {
  return encodeURIComponent(tag.trim().toLowerCase().replace(/\s+/g, "-"));
}

export function resolveTagFromSlug(
  slug: string,
  tags: readonly string[],
): string | null {
  const decoded = decodeURIComponent(slug);
  return tags.find((tag) => tagToSlug(tag) === decoded) ?? null;
}
