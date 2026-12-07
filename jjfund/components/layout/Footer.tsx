import Link from "next/link";
import { footerLinks, siteMeta, trust } from "@/lib/content";

export default function Footer() {
  const hasTrustLine = trust.businessEmail || trust.phone || trust.address || trust.registration;

  return (
    <footer className="border-t border-line/70 bg-ink-soft">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col gap-6 border-b border-line/70 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">Let&apos;s cross the corridor</p>
            <p className="h-display-md text-paper">{siteMeta.name}</p>
          </div>
          <Link
            href="/connect"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-bright"
          >
            Talk to us
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.95fr_0.75fr] lg:gap-8">
          <div>
            <p className="eyebrow mb-4">About</p>
            <p className="max-w-sm text-sm leading-relaxed text-paper-dim">{siteMeta.description}</p>
          </div>

          <div>
            <p className="eyebrow mb-4">Sitemap</p>
            <ul className="space-y-2.5">
              {footerLinks.sitemap.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-paper-dim transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Get in Touch</p>
            <ul className="space-y-2.5 text-sm text-paper-dim">
              <li>
                <Link href="/connect" className="transition-colors hover:text-accent">
                  Book a 20-minute call
                </Link>
              </li>
              {trust.businessEmail && (
                <li>
                  <a href={`mailto:${trust.businessEmail}`} className="transition-colors hover:text-accent">
                    {trust.businessEmail}
                  </a>
                </li>
              )}
              {trust.phone && <li>{trust.phone}</li>}
              <li>
                <a
                  href={`https://wa.me/${trust.whatsapp.number}`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  {trust.whatsapp.label}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Follow</p>
            <ul className="space-y-2.5">
              {footerLinks.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-paper-dim transition-colors hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {(hasTrustLine || trust.address || trust.registration) && (
          <div className="mt-10 space-y-1 border-t border-line/70 pt-6 text-xs text-paper-dim">
            {trust.address && <p>{trust.address}</p>}
            {trust.registration && <p>{trust.registration}</p>}
          </div>
        )}

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line/70 pt-8 text-xs text-paper-dim sm:flex-row sm:items-center">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/privacy" className="underline underline-offset-4">Privacy notice</Link>
            <Link href="/terms" className="underline underline-offset-4">Terms of use</Link>
          </nav>
          <p>© {new Date().getFullYear()} {siteMeta.name}. All rights reserved.</p>
          <p>Last updated: {trust.lastUpdated}</p>
        </div>
        <p className="mt-4 text-xs text-paper-dim/80">Regulated work delivered via our partner network — see Partners.</p>
      </div>
    </footer>
  );
}
