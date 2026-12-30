import Link from "next/link";
import { legalLinks, siteConfig } from "@/lib/site-config";
import { CookieSettingsButton } from "./CookieSettingsButton";

/** Minimal footer on a dark green band: institutional and legal pages only. */
export function Footer() {
  const linkCls = "text-sm text-footer-text hover:text-white hover:underline underline-offset-4";
  return (
    // The light focus ring keeps keyboard focus visible on the dark band.
    <footer className="mt-20 bg-footer [&_*:focus-visible]:outline-footer-text">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <nav aria-label="Institucional">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <Link href="/blog" className={linkCls}>
                Blog
              </Link>
            </li>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/perguntas-frequentes" className={linkCls}>
                Perguntas frequentes
              </Link>
            </li>
            <li>
              <CookieSettingsButton className={`${linkCls} text-left`} />
            </li>
          </ul>
        </nav>
        <p className="mt-6 text-xs text-footer-muted">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
