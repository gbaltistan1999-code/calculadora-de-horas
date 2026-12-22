import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { LiveClock } from "./LiveClock";
import { SiteNav } from "./SiteNav";

/** Site header: "24:00" badge logo, navigation and a live clock. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-paper">
      <div className="relative mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5"
          aria-label={`${siteConfig.name} — página inicial`}
        >
          <span aria-hidden className="num rounded-lg bg-accent px-2 py-1 text-sm font-bold text-on-accent">
            24:00
          </span>
          <span aria-hidden className="hidden text-[0.95rem] font-semibold tracking-tight text-charcoal min-[400px]:inline">
            Calculadora de Horas
          </span>
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <SiteNav />
          <span className="order-first inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-accent-soft px-2.5 py-1 text-sm font-medium text-accent-dark md:order-last">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            <LiveClock />
          </span>
        </div>
      </div>
    </header>
  );
}
