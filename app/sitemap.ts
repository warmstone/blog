import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/content";
import { getAllProjects } from "@/lib/content";
import { getAllTags } from "@/lib/content";
import { tagToSlug } from "@/lib/tags";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const posts = getAllPosts();
  const projects = getAllProjects();
  const tags = getAllTags();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}${post.url}`,
    lastModified: post.updated ?? post.date,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: p.updated ?? p.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const tagEntries: MetadataRoute.Sitemap = tags.map(({ tag }) => ({
    url: `${siteUrl}/tags/${tagToSlug(tag)}`,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [
    {
      url: siteUrl,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/projects`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/tags`,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    ...postEntries,
    ...projectEntries,
    ...tagEntries,
  ];
}
