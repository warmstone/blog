/** Get the site base URL used by metadata, RSS, robots, and sitemap. */
export function getSiteUrl(): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}

export function getCanonicalUrl(path: string): string {
  return `${getSiteUrl()}${path}`;
}
