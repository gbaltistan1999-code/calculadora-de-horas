import type { ComponentType } from "react";
import ComoSomarHoras from "@/content/blog/como-somar-horas-e-minutos";
import HoraDecimal from "@/content/blog/hora-decimal-o-que-e";
import ComoCalcularHorasExtras from "@/content/blog/como-calcular-horas-extras";
import BancoDeHorasComoFunciona from "@/content/blog/banco-de-horas-como-funciona";
import AdicionalNoturnoHoraReduzida from "@/content/blog/adicional-noturno-hora-reduzida";
import Escala12x36 from "@/content/blog/escala-12x36-como-funciona";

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
  /** 1200x630 illustration shown on the post and in the blog list. */
  cover: { src: string; alt: string };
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
    updated: "2026-12-31",
    related: ["/horas-trabalhadas", "/converter-hora-decimal"],
    cover: {
      src: "/blog/como-somar-horas-capa.svg",
      alt: "Calculadora comum mostrando 8,70 riscado, ao lado da soma correta 7h20 + 1h50 = 9h10",
    },
    Content: ComoSomarHoras,
  },
  {
    slug: "hora-decimal-o-que-e",
    title: "Hora decimal: o que é e como converter",
    description:
      "Saiba o que é hora decimal, por que 1,5 hora é 1h30 e não 1h50, e como converter entre hh:mm e decimal para calcular salário e cobrar serviços.",
    published: "2026-11-29",
    updated: "2026-12-31",
    related: ["/converter-hora-decimal", "/horas-extras"],
    cover: {
      src: "/blog/hora-decimal-capa.svg",
      alt: "Relógio com meia hora destacada e o texto 1,5 h = 1h30, e não 1h50",
    },
    Content: HoraDecimal,
  },
  {
    slug: "como-calcular-horas-extras",
    title: "Como calcular horas extras: passo a passo com exemplos",
    description:
      "Aprenda a calcular horas extras a partir do cartão de ponto: tolerância, hora decimal, divisor, adicional de 50% e 100% e reflexo no DSR, com exemplos.",
    published: "2026-12-17",
    related: ["/horas-extras", "/horas-trabalhadas", "/banco-de-horas"],
    cover: {
      src: "/blog/horas-extras-capa.svg",
      alt: "Barra de um dia com jornada de 8 horas e 1h30 de hora extra, e o cálculo 1,5 h × R$ 12 × 1,5 = R$ 27,00",
    },
    Content: ComoCalcularHorasExtras,
  },
  {
    slug: "banco-de-horas-como-funciona",
    title: "Banco de horas: como funciona e o que diz a CLT",
    description:
      "Entenda o banco de horas: prazos de compensação pela CLT, limite de 10 horas por dia, saldo negativo e o que acontece com as horas não compensadas.",
    published: "2026-12-23",
    related: ["/banco-de-horas", "/horas-extras", "/horas-trabalhadas"],
    cover: {
      src: "/blog/banco-de-horas-capa.svg",
      alt: "Gráfico de saldo do banco de horas semana a semana: +3h, −0h30, +3h e −4h de folga, com saldo final de +1h30",
    },
    Content: BancoDeHorasComoFunciona,
  },
  {
    slug: "adicional-noturno-hora-reduzida",
    title: "Adicional noturno: como calcular a hora reduzida (com exemplos)",
    description:
      "Aprenda a calcular o adicional noturno e a hora reduzida de 52min30s: tabela de conversão, exemplos em reais, hora extra noturna e regras do trabalho rural.",
    published: "2026-12-24",
    related: ["/adicional-noturno", "/horas-extras", "/horas-trabalhadas"],
    cover: {
      src: "/blog/adicional-noturno-capa.svg",
      alt: "Relógio de 24 horas com o período das 22h às 5h destacado e o texto 7h de relógio = 8h noturnas",
    },
    Content: AdicionalNoturnoHoraReduzida,
  },
  {
    slug: "escala-12x36-como-funciona",
    title: "Escala 12x36: como funciona, horas no mês e o que diz a CLT",
    description:
      "Entenda a escala 12x36: quantas horas dá por semana e por mês, intervalo, feriados, adicional noturno e hora extra no plantão, com exemplos e a regra da CLT.",
    published: "2026-12-26",
    related: ["/horas-trabalhadas", "/calculadora-de-ponto", "/adicional-noturno"],
    cover: {
      src: "/blog/escala-12x36-capa.svg",
      alt: "Escala 12x36 representada como 12 horas de trabalho seguidas de 36 horas de descanso, com cerca de 15 plantões por mês",
    },
    Content: Escala12x36,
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
