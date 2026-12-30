import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { getAllPosts, postPath } from "@/lib/blog";
import { calculatorLinks, legalLinks, siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

/** Only canonical, indexable pages. Dates: siteConfig.modified and each post's own date. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { modified } = siteConfig;
  const posts = getAllPosts();
  const postDate = (p: (typeof posts)[number]) => p.updated ?? p.published;
  // The blog index changes whenever a post is published or updated.
  const blogIndexDate = posts.map(postDate).sort().at(-1) ?? modified.legal;

  return [
    { url: absoluteUrl("/"), lastModified: new Date(modified.home), changeFrequency: "monthly", priority: 1 },
    ...calculatorLinks.map((l) => ({
      url: absoluteUrl(l.href),
      lastModified: new Date(modified.byPath[l.href] ?? modified.calculators),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/blog"), lastModified: new Date(blogIndexDate), changeFrequency: "weekly", priority: 0.6 },
    ...posts.map((p) => ({
      url: absoluteUrl(postPath(p.slug)),
      lastModified: new Date(postDate(p)),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    {
      url: absoluteUrl("/perguntas-frequentes"),
      lastModified: new Date(modified.legal),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    ...legalLinks.map((l) => ({
      url: absoluteUrl(l.href),
      lastModified: new Date(modified.byPath[l.href] ?? modified.legal),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
