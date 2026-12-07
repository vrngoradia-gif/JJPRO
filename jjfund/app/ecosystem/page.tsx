import type { Metadata } from "next";
import SectionReveal from "@/components/ui/SectionReveal";
import { ecosystem } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Ecosystem",
  description: ecosystem.subtitle,
  alternates: { canonical: "/ecosystem" },
};

export default function EcosystemPage() {
  return (
    <>
      <section className="px-6 pb-12 pt-32 md:px-10 md:pt-44">
        <SectionReveal className="mx-auto max-w-6xl">
          <p className="eyebrow">{ecosystem.eyebrow}</p>
          <h1 className="h-display-xl mt-6 max-w-3xl">{ecosystem.title}</h1>
          <p className="mt-8 max-w-[65ch] text-[17px] leading-relaxed text-paper-dim">{ecosystem.subtitle}</p>
        </SectionReveal>
      </section>

      <section className="px-6 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto max-w-6xl">
          {/* Diagram: three brands, one corridor */}
          <SectionReveal className="mt-6">
            <div className="grid gap-0 md:grid-cols-3">
              {ecosystem.brands.map((brand, i) => (
                <a
                  key={brand.name}
                  href={brand.href}
                  target={brand.href.startsWith("http") ? "_blank" : undefined}
                  rel={brand.href.startsWith("http") ? "noreferrer" : undefined}
                  className={`group border-t-2 border-accent px-0 py-8 transition-colors hover:bg-panel/60 md:px-8 ${i > 0 ? "md:border-l md:border-line" : ""}`}
                >
                  <p className="eyebrow">{brand.role}</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-paper transition-colors group-hover:text-accent">
                    {brand.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-paper-dim">{brand.line}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-accent">
                    {brand.href === "/" ? "You are here" : "Visit site →"}
                  </span>
                </a>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="mt-16 max-w-[65ch] border-t border-line pt-10">
            <p className="text-[15px] leading-relaxed text-paper-dim">
              JJ PRO advises and raises, Avenor Nexus builds and backs, and Merovant Global trades and delivers.
              A founder can move from narrative to capital to an operating team to cross-border revenue without
              leaving the ecosystem.
            </p>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
