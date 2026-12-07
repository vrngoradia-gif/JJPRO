import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionReveal from "@/components/ui/SectionReveal";
import CtaButton from "@/components/ui/CtaButton";
import JourneyMap from "@/components/ui/JourneyMap";
import { home, services, gcc, siteMeta } from "@/lib/content";

export const metadata: Metadata = {
  title: `${siteMeta.name} — ${siteMeta.tagline}`,
  description: siteMeta.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero: <=10-word headline, left-aligned, one button + one text link */}
      <section className="px-6 pb-20 pt-32 md:px-10 md:pb-24 md:pt-44">
        <SectionReveal className="mx-auto max-w-6xl">
          <p className="eyebrow">{home.hero.eyebrow}</p>
          <h1 className="h-display-xl mt-6 max-w-3xl">{home.hero.title}</h1>
          <p className="mt-8 max-w-[65ch] text-[17px] leading-relaxed text-paper-dim">
            {home.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <CtaButton href={home.hero.primaryCta.href}>{home.hero.primaryCta.label}</CtaButton>
            <Link
              href={home.hero.secondaryLink.href}
              className="text-sm font-medium text-paper underline underline-offset-8 transition-colors hover:text-accent"
            >
              {home.hero.secondaryLink.label}
            </Link>
          </div>
          {home.hero.logoStrip.length > 0 && (
            <div className="mt-14 flex flex-wrap items-center gap-8 border-t border-line/70 pt-8">
              {home.hero.logoStrip.map((logo) => (
                <Image key={logo.name} src={logo.src} alt={logo.name} width={120} height={40} className="h-8 w-auto opacity-70" />
              ))}
            </div>
          )}
        </SectionReveal>
      </section>

      {/* 2 — What we do: list rows, not cards */}
      <section className="bg-ink-soft px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionReveal>
            <p className="eyebrow">{home.whatWeDo.kicker}</p>
            <h2 className="h-display-lg mt-6 max-w-2xl">{home.whatWeDo.heading}</h2>
          </SectionReveal>
          <div className="mt-12">
            {[...services.map((s) => ({ name: s.title, line: s.tagline, href: s.cta.href })), { name: "GCC Establishment", line: gcc.title, href: "/gcc" }].map((row, i) => (
              <SectionReveal key={row.name} delay={i * 0.05}>
                <Link
                  href={row.href}
                  className="group flex flex-col gap-1 border-t border-line py-6 transition-colors last:border-b hover:bg-panel/60 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="w-72 shrink-0 font-display text-xl font-semibold text-paper transition-colors group-hover:text-accent">
                    {row.name}
                  </span>
                  <span className="text-[15px] text-paper-dim">{row.line}</span>
                  <span className="ml-auto hidden text-accent opacity-0 transition-opacity group-hover:opacity-100 sm:block">→</span>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Why us */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionReveal>
            <p className="eyebrow">{home.whyUs.kicker}</p>
            <h2 className="h-display-lg mt-6 max-w-2xl">{home.whyUs.heading}</h2>
          </SectionReveal>
          <div className="mt-12 grid gap-x-12 md:grid-cols-2">
            {home.whyUs.points.map((point, i) => (
              <SectionReveal key={point.title} delay={i * 0.05} className="border-t border-line py-7">
                <h3 className="font-display text-xl font-semibold text-paper">{point.title}</h3>
                <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-paper-dim">{point.body}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — How it works: interactive 90-day journey + honest filter + price signal */}
      <section className="bg-ink-soft px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionReveal>
            <p className="eyebrow">{home.journey.kicker}</p>
            <h2 className="h-display-lg mt-6 max-w-2xl">{home.journey.heading}</h2>
            <p className="mt-4 max-w-[65ch] text-[15px] text-paper-dim">{home.journey.body}</p>
          </SectionReveal>
          <SectionReveal delay={0.1} className="mt-10">
            <JourneyMap />
          </SectionReveal>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <SectionReveal>
              <h3 className="font-display text-2xl text-paper">{home.notFor.heading}</h3>
              <ul className="mt-5 space-y-4">
                {home.notFor.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-paper-dim">
                    <span aria-hidden className="mt-1 text-accent">✕</span>
                    <span className="max-w-[60ch]">{p}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <h3 className="font-display text-2xl text-paper">What it costs</h3>
              <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-paper-dim">{home.priceSignal}</p>
              <Link href="/connect" className="mt-4 inline-block text-sm font-medium text-paper underline underline-offset-8 transition-colors hover:text-accent">
                Talk to us about your venture →
              </Link>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 5 — Proof (hidden until real content exists) */}
      {(home.proof.numbers.length > 0 || home.proof.testimonials.length > 0) ? (
        <section className="px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">{home.proof.kicker}</p>
            <div className="mt-10 grid gap-10 sm:grid-cols-3">
              {home.proof.numbers.map((n) => (
                <div key={n.label}>
                  <p className="font-display text-5xl text-accent">{n.value}</p>
                  <p className="mt-2 text-sm text-paper-dim">{n.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 space-y-8">
              {home.proof.testimonials.map((t) => (
                <blockquote key={t.name} className="max-w-[65ch] border-l-2 border-accent pl-6">
                  <p className="text-[17px] text-paper">“{t.quote}”</p>
                  <footer className="mt-2 text-sm text-paper-dim">{t.name}, {t.role}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 6 — Ventures & team (ventures wall with status + founder) */}
      <section id="ventures" className={`px-6 py-20 md:px-10 md:py-28 ${(home.proof.numbers.length > 0 || home.proof.testimonials.length > 0) ? "bg-ink-soft" : ""}`}>
        <div className="mx-auto max-w-6xl">
          <SectionReveal>
            <p className="eyebrow">{home.ventures.kicker}</p>
            <h2 className="h-display-lg mt-6 max-w-2xl">{home.ventures.heading}</h2>
          </SectionReveal>

          <div className="mt-12">
            {home.ventures.list.map((v, i) => (
              <SectionReveal key={v.name} delay={i * 0.05}>
                <a
                  href={v.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-1 border-t border-line py-6 transition-colors last:border-b hover:bg-panel/60 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="w-72 shrink-0 font-display text-xl font-semibold text-paper transition-colors group-hover:text-accent">
                    {v.name}
                  </span>
                  <span className="text-[15px] text-paper-dim">{v.line}</span>
                  <span className="ml-auto inline-flex w-fit items-center rounded-full border border-line px-3 py-1 text-xs uppercase tracking-widest text-paper-dim">
                    {v.status}
                  </span>
                </a>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal className="mt-16 flex flex-col gap-8 border-t border-line pt-12 sm:flex-row sm:items-start">
            <Image
              src={home.founder.photo}
              alt={home.founder.name}
              width={320}
              height={400}
              className="h-48 w-36 rounded-xl object-cover"
            />
            <div className="max-w-[65ch]">
              <p className="eyebrow">{home.founder.kicker}</p>
              <h3 className="mt-3 font-display text-2xl text-paper">{home.founder.name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-paper-dim">{home.founder.anchorLine}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-paper-dim">{home.founder.presence}</p>
              <a
                href={home.founder.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm font-medium text-paper underline underline-offset-8 transition-colors hover:text-accent"
              >
                LinkedIn →
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 7 — FAQ */}
      <section className="bg-ink-soft px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionReveal>
            <p className="eyebrow">{home.faq.kicker}</p>
            <h2 className="h-display-lg mt-6 max-w-2xl">{home.faq.heading}</h2>
          </SectionReveal>
          <div className="mt-10 max-w-[65ch]">
            {home.faq.items.map((item, i) => (
              <SectionReveal key={item.q} delay={i * 0.04}>
                <details className="group border-t border-line py-5 last:border-b">
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 font-display text-lg font-semibold text-paper transition-colors hover:text-accent">
                    {item.q}
                    <span aria-hidden className="text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-paper-dim">{item.a}</p>
                </details>
              </SectionReveal>
            ))}
          </div>
          <SectionReveal delay={0.1} className="mt-8">
            <Link href="/connect" className="text-sm font-medium text-paper underline underline-offset-8 transition-colors hover:text-accent">
              {home.faq.stillQuestions}
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* 8 — Ecosystem teaser + contact */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionReveal>
            <p className="eyebrow">{home.ecosystemTeaser.kicker}</p>
            <h2 className="h-display-lg mt-6 max-w-2xl">{home.ecosystemTeaser.heading}</h2>
            <p className="mt-4 max-w-[65ch] text-[17px] leading-relaxed text-paper-dim">{home.ecosystemTeaser.body}</p>
            <Link href={home.ecosystemTeaser.cta.href} className="mt-5 inline-block text-sm font-medium text-paper underline underline-offset-8 transition-colors hover:text-accent">
              {home.ecosystemTeaser.cta.label} →
            </Link>
          </SectionReveal>

          <SectionReveal delay={0.1} className="mt-20 border-t border-line pt-16">
            <h2 className="h-display-lg max-w-2xl">{home.contactCta.heading}</h2>
            <p className="mt-4 max-w-[65ch] text-[17px] text-paper-dim">{home.contactCta.body}</p>
            <div className="mt-8">
              <CtaButton href={home.contactCta.button.href}>{home.contactCta.button.label}</CtaButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
