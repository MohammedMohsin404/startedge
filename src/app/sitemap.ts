import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { SERVICE_PAGES } from "@/data/service-pages";
import { SITE_CONFIG } from "@/data/site";

const LAST_MODIFIED = new Date("2026-12-12");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    ...SERVICE_PAGES.map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
    { path: "/portfolio/contrastai", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    ...BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blood-community", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path === "/" ? "" : route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
