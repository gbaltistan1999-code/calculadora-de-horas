import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import logo from "@/public/logo.png";
import { LiveClock } from "./LiveClock";
import { SiteNav } from "./SiteNav";

/**
 * Site header. The "24:00" badge logo and the live clock belong to the dark
 * "Painel noturno" theme: CSS shows them (and hides the image logo) only on
 * pages that use it — see .night-only / .day-only in globals.css.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-paper">
      <div className="relative mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="inline-flex shrink-0 items-center" aria-label={`${siteConfig.name} — página inicial`}>
          <Image src={logo} alt={siteConfig.name} priority className="day-only h-10 w-auto" sizes="154px" />
          <span className="night-only items-center gap-2.5">
            <span className="num rounded-lg bg-accent px-2 py-1 text-sm font-bold text-on-accent">24:00</span>
            <span className="hidden text-[0.95rem] font-semibold tracking-tight text-charcoal min-[400px]:inline">
              calculadora de horas
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <SiteNav />
          <span className="night-only order-first items-center gap-2 rounded-lg border border-sand-200 px-2.5 py-1 text-sm text-charcoal md:order-last">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            <LiveClock />
          </span>
        </div>
      </div>
    </header>
  );
}
