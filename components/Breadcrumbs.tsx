import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function breadcrumbTrail(items: Crumb[]): Crumb[] {
  return [{ name: "Início", path: "/" }, ...items];
}

/** Visible breadcrumb + matching BreadcrumbList structured data. */
/** withSchema=false when the page puts the BreadcrumbList in its own @graph (use breadcrumbTrail). */
export function Breadcrumbs({ items, withSchema = true }: { items: Crumb[]; withSchema?: boolean }) {
  const all = breadcrumbTrail(items);
  return (
    <>
      <nav aria-label="Trilha de navegação" className="text-sm text-stone-muted">
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="inline-flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className="text-charcoal-soft">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="hover:text-charcoal hover:underline underline-offset-4">
                      {c.name}
                    </Link>
                    <ChevronRight aria-hidden className="h-3.5 w-3.5" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      {withSchema && <JsonLd data={breadcrumbJsonLd(all)} />}
    </>
  );
}
