import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { formatPostDate, getAllPosts, postPath } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog | Calculadora de Horas",
  description:
    "Artigos práticos sobre cálculo de horas, hora decimal, horas extras, banco de horas e controle de jornada, com exemplos resolvidos.",
  path: "/blog",
});

export default function Page() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
      <header className="mb-8 mt-5">
        <h1 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">Blog</h1>
        <p className="mt-3 text-lg leading-relaxed text-charcoal-soft">
          Guias práticos sobre como calcular horas, com exemplos resolvidos passo a passo.
        </p>
      </header>
      <ul className="space-y-4">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={postPath(p.slug)}
              className="flex flex-col gap-4 rounded-xl border border-sand-200 bg-paper p-4 transition-colors hover:border-sand-300 hover:bg-sand-100 sm:flex-row sm:items-start sm:p-5"
            >
              <Image
                src={p.cover.src}
                alt=""
                width={1200}
                height={630}
                unoptimized
                className="h-auto w-full shrink-0 rounded-lg border border-sand-200 sm:w-56"
              />
              <div>
              <h2 className="text-xl font-semibold text-charcoal">{p.title}</h2>
              <p className="mt-2 leading-relaxed text-charcoal-soft">{p.description}</p>
              <p className="mt-3 text-sm text-stone-muted">
                <time dateTime={p.published}>{formatPostDate(p.published)}</time>
              </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
