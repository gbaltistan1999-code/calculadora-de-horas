import type { Metadata } from "next";
import { siteConfig } from "./site-config";

/** Generated from the logo; see app/opengraph-image.png. */
const OG_IMAGE = {
  url: `${siteConfig.url}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: siteConfig.name,
};

export function absoluteUrl(path: string): string {
  // Next.js normalizes the root canonical to the bare origin; keep sitemap/JSON-LD identical.
  if (path === "/" || path === "") return siteConfig.url;
  return `${siteConfig.url}${path}`;
}

/** Build per-page metadata with canonical, robots and Open Graph (pt_BR). */
export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** Blog posts use "article" with ISO dates. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = absoluteUrl(opts.path);
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      ...(opts.type === "article"
        ? { type: "article" as const, publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime }
        : { type: "website" as const }),
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: opts.title,
      description: opts.description,
      // Page-level openGraph replaces the root one, so the shared image is set explicitly.
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE.url],
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function webApplicationJsonLd(opts: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: siteConfig.language,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    author: { "@type": "Person", name: siteConfig.author.name, url: absoluteUrl(siteConfig.author.url) },
    publisher: { "@id": ORG_ID },
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

/** The site's publisher identity (name, logo); other schemas point to it by @id. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` },
    ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated?: string;
  /** Path of the post's cover image (listed before the shared share image). */
  image?: string;
}) {
  const org = { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url: absoluteUrl("/") };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.path),
    mainEntityOfPage: absoluteUrl(opts.path),
    datePublished: opts.published,
    dateModified: opts.updated ?? opts.published,
    inLanguage: siteConfig.language,
    image: opts.image ? [absoluteUrl(opts.image), OG_IMAGE.url] : OG_IMAGE.url,
    isPartOf: { "@id": WEBSITE_ID },
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: absoluteUrl(siteConfig.author.url),
      image: absoluteUrl(siteConfig.author.image),
    },
    publisher: { ...org, logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` } },
  };
}
