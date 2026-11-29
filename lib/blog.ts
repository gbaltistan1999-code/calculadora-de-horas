import type { ComponentType } from "react";
import ComoSomarHoras from "@/content/blog/como-somar-horas-e-minutos";
import HoraDecimal from "@/content/blog/hora-decimal-o-que-e";

export type BlogPost = {
  slug: string;
  /** SEO <title> and H1. */
  title: string;
  description: string;
  /** ISO dates (AAAA-MM-DD). */
  published: string;
  updated?: string;
  /** Paths of calculator pages linked at the end of the post. */
  related: string[];
  Content: ComponentType;
};

/**
 * Blog registry. To publish a post: create content/blog/<slug>.tsx exporting a
 * default component with the body (h2/p/ul... styled by .prose-content), then
 * add an entry here. Routes, sitemap and the index page pick it up automatically.
 */
const posts: BlogPost[] = [
  {
    slug: "como-somar-horas-e-minutos",
    title: "Como somar horas e minutos sem errar",
    description:
      "Entenda por que a calculadora comum erra ao somar horas e aprenda o método passo a passo para somar e subtrair horas e minutos, com exemplos.",
    published: "2026-11-29",
    related: ["/horas-trabalhadas", "/converter-hora-decimal"],
    Content: ComoSomarHoras,
  },
  {
    slug: "hora-decimal-o-que-e",
    title: "Hora decimal: o que é e como converter",
    description:
      "Saiba o que é hora decimal, por que 1,5 hora é 1h30 e não 1h50, e como converter entre hh:mm e decimal para calcular salário e cobrar serviços.",
    published: "2026-11-29",
    related: ["/converter-hora-decimal", "/horas-extras"],
    Content: HoraDecimal,
  },
];

/** Newest first. */
export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.published.localeCompare(a.published));
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function postPath(slug: string): string {
  return `/blog/${slug}`;
}

/** "2026-11-29" -> "29 de novembro de 2026" (timezone-safe). */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}
