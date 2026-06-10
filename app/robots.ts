import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.SITE_URL ?? "https://blog.example.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/search?", "/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
