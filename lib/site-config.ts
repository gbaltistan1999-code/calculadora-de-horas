/**
 * Public site configuration. No environment variables are used anywhere in
 * this project: edit this file to change the domain, name or navigation.
 */
export const siteConfig = {
  name: "Calculadora de Horas",
  // Production domain as connected in Vercel (note: "calculador", without the "a").
  url: "https://calculadordehoras.com",
  locale: "pt_BR",
  language: "pt-BR",
  description:
    "Calculadora de horas grátis: some e subtraia horas, calcule horas trabalhadas, horas extras, banco de horas e hora decimal. Rápida e sem cadastro.",
  /**
   * LAUNCH REQUIREMENT: set the owner's real contact email before going live.
   * While this is null the Contato page shows a visible notice instead of an
   * address, and no fake email is ever displayed.
   */
  contactEmail: "alyihmed1999@gmail.com" as string | null,
  /**
   * Named author of the site's articles and explanations. Shown on blog posts
   * (byline + BlogPosting schema), the About and Methodology pages. Add a
   * role or credential here only if it is real.
   */
  author: { name: "Ashfaq Ahmed", url: "/sobre#autor", image: "/autor/ashfaq-ahmed.webp" },
  /** Google Search Console HTML-tag verification code (public, not a secret). */
  googleSiteVerification: "3ZmFTX_FjOBtBHg9IEHnVFvfFkJjxAgfDAqiWLKuIVg",
  /** Date the legal/content texts were last reviewed (DD/MM/AAAA). */
  lastUpdated: "25/11/2026",
  /**
   * Sitemap <lastmod> (AAAA-MM-DD). Change a date only when that page's
   * content changes meaningfully, not for design tweaks: Google trusts
   * lastmod only while it stays accurate.
   */
  modified: {
    home: "2026-12-31",
    calculators: "2026-11-25",
    legal: "2026-11-25",
    /** Pages whose content changed after the dates above. */
    byPath: {
      "/calculadora-de-minutos": "2026-12-31",
      "/diferenca-entre-horarios": "2026-12-31",
      "/converter-hora-decimal": "2026-12-31",
      "/contato": "2026-12-31",
      "/calculadora-de-ponto": "2026-12-24",
      "/horas-trabalhadas": "2026-12-24",
    } as Record<string, string>,
  },
} as const;

/** label: short menu text; name: the full tool name used in link cards. */
export type NavLink = { href: string; label: string; name: string; description: string };

export const calculatorLinks: NavLink[] = [
  {
    href: "/horas-trabalhadas",
    name: "Calculadora de horas trabalhadas",
    label: "Horas trabalhadas",
    description: "Entrada, saída e intervalo, com total diário e semanal.",
  },
  {
    href: "/calculadora-de-ponto",
    name: "Calculadora de ponto",
    label: "Calculadora de ponto",
    description: "Quatro batidas por dia, saldo da semana e tolerância de 10 minutos.",
  },
  {
    href: "/horas-extras",
    name: "Calculadora de horas extras",
    label: "Horas extras",
    description: "Valor das horas extras com percentual configurável.",
  },
  {
    href: "/banco-de-horas",
    name: "Calculadora de banco de horas",
    label: "Banco de horas",
    description: "Saldo positivo ou negativo entre horas previstas e trabalhadas.",
  },
  {
    href: "/adicional-noturno",
    name: "Calculadora de adicional noturno",
    label: "Adicional noturno",
    description: "Hora noturna reduzida e adicional sobre a hora diurna.",
  },
  {
    href: "/converter-hora-decimal",
    name: "Conversor de hora decimal",
    label: "Converter hora decimal",
    description: "Transforme hh:mm em decimal e decimal em hh:mm.",
  },
  {
    href: "/diferenca-entre-horarios",
    name: "Calculadora de diferença entre horários",
    label: "Diferença entre horários",
    description: "Tempo entre dois horários, inclusive após a meia-noite.",
  },
  {
    href: "/calculadora-de-minutos",
    name: "Calculadora de minutos",
    label: "Minutos",
    description: "Converta minutos em horas, horas em minutos e some tempos.",
  },
];

export const legalLinks: { href: string; label: string }[] = [
  { href: "/sobre", label: "Sobre nós" },
  { href: "/metodologia", label: "Metodologia" },
  { href: "/contato", label: "Contato" },
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/termos-de-uso", label: "Termos de Uso" },
  { href: "/politica-de-cookies", label: "Política de Cookies" },
  { href: "/aviso-legal", label: "Aviso Legal" },
];
