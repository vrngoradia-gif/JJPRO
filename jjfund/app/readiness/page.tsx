import type { Metadata } from "next";
import SectionReveal from "@/components/ui/SectionReveal";
import ReadinessAssessment from "@/components/ui/ReadinessAssessment";
import { readiness } from "@/lib/content";

export const metadata: Metadata = {
  title: "Startup Readiness Assessment",
  description: readiness.subtitle,
  alternates: { canonical: "/readiness" },
};

export default function ReadinessPage() {
  return (
    <section className="px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-44">
      <div className="mx-auto max-w-3xl">
        <SectionReveal>
          <p className="eyebrow">{readiness.eyebrow}</p>
          <h1 className="h-display-lg mt-6">{readiness.title}</h1>
          <p className="mt-6 max-w-[65ch] text-[17px] leading-relaxed text-paper-dim">{readiness.subtitle}</p>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <ReadinessAssessment />
        </SectionReveal>
      </div>
    </section>
  );
}
