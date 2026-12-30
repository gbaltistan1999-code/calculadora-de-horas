import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BlogFigure } from "@/components/BlogFigure";
import { Breadcrumbs, breadcrumbTrail } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { formatPostDate, getAllPosts, getPost, postPath } from "@/lib/blog";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { calculatorLinks, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: postPath(post.slug),
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated ?? post.published,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const path = postPath(post.slug);
  const related = post.related
    .map((h) => calculatorLinks.find((l) => l.href === h))
    .filter((l): l is (typeof calculatorLinks)[number] => !!l);
  const { Content } = post;
  const crumbs = [
    { name: "Blog", path: "/blog" },
    { name: post.title, path },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <Breadcrumbs items={crumbs} withSchema={false} />
      <JsonLd
        data={[
          articleJsonLd({
            title: post.title,
            description: post.description,
            path,
            published: post.published,
            updated: post.updated,
            image: post.cover.src,
          }),
          breadcrumbJsonLd(breadcrumbTrail(crumbs)),
        ]}
      />
      <header className="mb-8 mt-5">
        <h1 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">{post.title}</h1>
        <p className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-stone-muted">
          <Image
            src={siteConfig.author.image}
            alt=""
            width={32}
            height={32}
            className="mr-1 h-8 w-8 rounded-full border border-sand-200 object-cover"
          />
          Por
          <Link href={siteConfig.author.url} rel="author" className="font-medium text-charcoal-soft hover:underline underline-offset-4">
            {siteConfig.author.name}
          </Link>
          · Publicado em <time dateTime={post.published}>{formatPostDate(post.published)}</time>
          {post.updated && (
            <>
              {" "}
              · Atualizado em <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
            </>
          )}
        </p>
      </header>
      <BlogFigure src={post.cover.src} alt={post.cover.alt} width={1200} height={630} priority />
      <article className="prose-content">
        <Content />
      </article>

      {related.length > 0 && (
        <aside className="mt-12 rounded-xl border border-sand-200 bg-paper p-5">
          <h2 className="text-lg font-semibold text-charcoal">Calculadoras relacionadas</h2>
          <ul className="mt-3 space-y-2">
            {related.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-dark">
                  {l.name}
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <span className="block text-sm text-stone-muted">{l.description}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <p className="mt-8">
        <Link href="/blog" className="text-sm text-stone-muted hover:text-charcoal hover:underline underline-offset-4">
          ← Todos os artigos
        </Link>
      </p>
    </div>
  );
}
