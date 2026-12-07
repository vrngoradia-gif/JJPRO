import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SectionReveal from "@/components/ui/SectionReveal";
import ConnectWithParams from "./ConnectWithParams";
import ConnectForm from "@/components/forms/ConnectForm";
import { connect, trust } from "@/lib/content";

export const metadata: Metadata = {
  title: "Connect",
  description: connect.subtitle,
  alternates: { canonical: "/connect" },
};

export default function ConnectPage() {
  return (
    <>
      <section className="px-6 pb-12 pt-32 md:px-10 md:pt-44">
        <SectionReveal className="mx-auto max-w-3xl">
          <p className="eyebrow">{connect.eyebrow}</p>
          <h1 className="h-display-lg mt-6">{connect.title}</h1>
          <p className="mt-6 max-w-[65ch] text-[17px] leading-relaxed text-paper-dim">{connect.subtitle}</p>
          <p className="mt-4 text-sm font-medium text-accent">{connect.responseTime}</p>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 md:px-10 md:pb-32">
        <SectionReveal>
          <h2 className="font-display text-2xl text-paper">{connect.form.heading}</h2>
          <div className="mt-8">
            <Suspense fallback={<ConnectForm />}><ConnectWithParams /></Suspense>
          </div>
        </SectionReveal>

        {trust.bookingUrl && (
          <SectionReveal delay={0.05} className="mt-12 border-t border-line/70 pt-8">
            <p className="font-display text-lg text-paper">{connect.booking.heading}</p>
            <p className="mt-2 max-w-[65ch] text-[15px] text-paper-dim">{connect.booking.body}</p>
            <a
              href={trust.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-accent px-6 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
            >
              {connect.booking.ctaLabel}
            </a>
          </SectionReveal>
        )}

        <SectionReveal delay={0.1} className="mt-12 border-t border-line/70 pt-8">
          <p className="font-display text-lg text-paper">{connect.whatNext.heading}</p>
          <ol className="mt-5 space-y-4">
            {connect.whatNext.steps.map((step, i) => (
              <li key={step} className="flex items-baseline gap-4 text-[15px] text-paper-dim">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-soft text-xs font-semibold text-accent">
                  {i + 1}
                </span>
                <span className="max-w-[60ch]">{step}</span>
              </li>
            ))}
          </ol>
        </SectionReveal>

        <SectionReveal delay={0.15} className="mt-12 border-t border-line/70 pt-8">
          <p className="font-display text-lg text-paper">{connect.readinessTeaser.heading}</p>
          <p className="mt-2 max-w-[65ch] text-[15px] text-paper-dim">{connect.readinessTeaser.body}</p>
          <Link
            href={connect.readinessTeaser.cta.href}
            className="mt-3 inline-block text-sm font-medium text-paper underline underline-offset-8 transition-colors hover:text-accent"
          >
            {connect.readinessTeaser.cta.label} →
          </Link>
        </SectionReveal>
      </section>
    </>
  );
}
