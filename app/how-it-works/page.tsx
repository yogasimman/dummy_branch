import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CtaFinale from "@/components/CtaFinale";
import CareImage from "@/components/CareImage";
import { media } from "@/lib/media";
import { careJourney, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: `How it works — ${siteConfig.name}`,
  description:
    "The care journey from first call to ongoing placement — four steps, no long intake form, no guessing on skill level.",
};

export default function HowItWorksPage() {
  return (
    <>
      <section className="container-main pt-14 md:pt-20 pb-6">
        <Reveal as="p" className="text-eyebrow">How it works</Reveal>
        <Reveal as="h1" className="text-display-2 mt-4 measure-healthcare" delayMs={60}>
          From a phone call to a caregiver at the door.
        </Reveal>
        <Reveal
          as="p"
          className="text-lead measure-healthcare mt-6"
          style={{ color: "var(--text-muted)" }}
          delayMs={120}
        >
          Most families reach us straight from a hospital discharge conversation, with
          little notice. This is the realistic version of how that goes — not a marketing
          timeline.
        </Reveal>
      </section>

      {/* Scroll-paced vertical reveal — this build's primary motion signature */}
      <section className="section-heading-space">
        <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            {careJourney.map((step, i) => (
              <Reveal
                key={step.step}
                delayMs={i * 90}
                className="grid grid-cols-[auto_1fr] gap-6 md:gap-10 py-10 md:py-14"
                style={{
                  borderBottom: i < careJourney.length - 1 ? "1px solid var(--line)" : "none",
                }}
              >
                <span
                  className="text-display-2 font-display leading-none"
                  style={{ color: "var(--accent)", opacity: 0.35 }}
                  aria-hidden
                >
                  {step.step}
                </span>
                <div>
                  <h2 className="text-h2">{step.title}</h2>
                  <p className="mt-4 text-lead measure-healthcare" style={{ color: "var(--text-muted)" }}>
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="hidden lg:block lg:col-span-5">
            <Reveal
              delayMs={100}
              className="sticky top-28 relative aspect-[4/5] w-full overflow-hidden rounded-[14px]"
            >
              <CareImage
                asset={media.howItWorks}
                width={480}
                height={600}
                sizes="400px"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-heading-space" style={{ background: "var(--bg-panel)" }}>
        <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-10">
          <Reveal>
            <h2 className="text-h3">What we won&apos;t promise</h2>
            <p className="mt-3 measure-healthcare" style={{ color: "var(--text-muted)" }}>
              A guaranteed hour of arrival, a fixed price before we know the case, or a
              tier of staffing chosen for convenience rather than the condition. Same-day
              or next-day placement is the honest expectation, not an instant one.
            </p>
          </Reveal>
          <Reveal delayMs={80}>
            <h2 className="text-h3">What stays true after placement</h2>
            <p className="mt-3 measure-healthcare" style={{ color: "var(--text-muted)" }}>
              The relationship doesn&apos;t end once a caregiver is placed. If the fit
              isn&apos;t right — on skill or on personality — tell us and it gets
              corrected, not re-negotiated from scratch.
            </p>
          </Reveal>
        </div>
        <div className="container-main mt-10">
          <Link href="/services" className="btn btn-secondary">
            See services by tier
          </Link>
        </div>
      </section>

      <CtaFinale />
    </>
  );
}
