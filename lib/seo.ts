/** Get the site base URL. Uses SITE_URL env var in production, falls back to localhost in dev. */
export function getSiteUrl(): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  if (process.env.NODE_ENV === "production") return "https://blog.example.com";
  return "http://localhost:3000";
}

export function getCanonicalUrl(path: string): string {
  return `${getSiteUrl()}${path}`;
}
