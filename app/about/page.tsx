import type { Metadata } from "next";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import PlaceholderNotice from "@/components/PlaceholderNotice";
import TierBadge from "@/components/TierBadge";
import CtaFinale from "@/components/CtaFinale";
import CareImage from "@/components/CareImage";
import { media } from "@/lib/media";
import { siteConfig, tierMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: `About & trust — ${siteConfig.name}`,
  description:
    "Who is accountable, how staff are tiered, and what we do and don't claim — the specific, checkable facts this category runs on.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-main pt-14 md:pt-20 pb-6">
        <Reveal as="p" className="text-eyebrow">About &amp; trust</Reveal>
        <Reveal as="h1" className="text-display-2 mt-4 measure-healthcare" delayMs={60}>
          The specific, checkable facts — not adjectives.
        </Reveal>
        <Reveal
          as="p"
          className="text-lead measure-healthcare mt-6"
          style={{ color: "var(--text-muted)" }}
          delayMs={120}
        >
          &ldquo;Caring and professional&rdquo; is what every provider in this category
          claims. What actually differentiates one is who is accountable, what&apos;s
          registered, and how honestly staffing tiers are described. Here is exactly
          that, including what we can&apos;t yet show you and why.
        </Reveal>
      </section>

      <section className="container-main pb-10">
        <Reveal delayMs={100} className="relative w-full aspect-[21/9] overflow-hidden rounded-[14px]">
          <CareImage
            asset={media.about}
            width={1200}
            height={514}
            sizes="(min-width: 1120px) 1120px, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <p className="text-xs mt-3" style={{ color: "var(--text-faint)" }}>
          Illustrative photography — not a photo of our own staff, contact, or clients.
        </p>
      </section>

      {/* Accountability — named contact + registration, honestly placeholdered */}
      <section className="section-heading-space">
        <div className="container-main grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Reveal className="card p-8">
            <h2 className="text-h3">Accountable contact</h2>
            <p className="mt-3 measure-healthcare" style={{ color: "var(--text-muted)" }}>
              A single named point of contact — including for medical accountability —
              exists for {siteConfig.name}. We&apos;re not publishing a name here until
              it can be shown accurately and verifiably.
            </p>
            <div className="mt-5">
              <PlaceholderNotice>
                {siteConfig.medicalLeadPlaceholder}. This will carry a real name, not a
                title alone, once confirmed for publication.
              </PlaceholderNotice>
            </div>
          </Reveal>

          <Reveal className="card p-8" delayMs={80}>
            <h2 className="text-h3">Registration &amp; service area</h2>
            <p className="mt-3 measure-healthcare" style={{ color: "var(--text-muted)" }}>
              {siteConfig.name} operates as a registered service in {siteConfig.city}{" "}
              and surrounding areas. We do not display a registration number until it is
              real and verifiable — an invented one would defeat the point of stating it.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <PlaceholderNotice>{siteConfig.registrationPlaceholder}</PlaceholderNotice>
              <PlaceholderNotice>{siteConfig.addressPlaceholder}</PlaceholderNotice>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Honest tier descriptions */}
      <section className="section-heading-space" style={{ background: "var(--bg-panel)" }}>
        <div className="container-main">
          <Reveal as="h2" className="text-h2 measure-healthcare">
            How staff are actually tiered — no service is staffed down to save cost.
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {Object.entries(tierMeta)
              .sort((a, b) => a[1].order - b[1].order)
              .map(([key, meta], i) => (
                <Reveal key={key} delayMs={i * 80} className="card p-7">
                  <TierBadge tier={key as keyof typeof tierMeta} />
                  <h3 className="text-h3 mt-4">{meta.label}</h3>
                  <p className="text-sm mt-3" style={{ color: "var(--text-muted)" }}>
                    {meta.description}
                  </p>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      {/* What we don't claim */}
      <section className="section-heading-space">
        <div className="container-main">
          <Reveal as="h2" className="text-h2 measure-healthcare">
            What we deliberately don&apos;t claim
          </Reveal>
          <Reveal
            as="p"
            className="text-lead measure-healthcare mt-4"
            style={{ color: "var(--text-muted)" }}
            delayMs={60}
          >
            No invented years-in-business, patient counts, certifications, awards, or
            clinical outcome statistics. If a number isn&apos;t verifiable, it isn&apos;t
            on this site — process transparency and specific service description stand
            in for scale we haven&apos;t earned yet or can&apos;t show.
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {[
              "No fabricated “500+ families served” style counters.",
              "No invented certifications, partnerships, or awards.",
              "No clinical success-rate or outcome statistics.",
              "No photograph on this site is presented as our staff, contact, or clients — illustrative photography is used honestly, never captioned as if it were real.",
            ].map((item, i) => (
              <Reveal
                key={item}
                delayMs={i * 60}
                className="flex gap-3 py-5"
                style={{ borderBottom: "1px solid var(--line)" }}
              >
                <Check
                  size={18}
                  strokeWidth={2}
                  aria-hidden
                  className="shrink-0 mt-0.5"
                  style={{ color: "var(--tier-nurse)" }}
                />
                <p>{item}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaFinale />
    </>
  );
}
