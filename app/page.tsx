import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import TierBadge from "@/components/TierBadge";
import CtaFinale from "@/components/CtaFinale";
import CareImage from "@/components/CareImage";
import { media } from "@/lib/media";
import {
  anxieties,
  careJourney,
  services,
  siteConfig,
  tierMeta,
} from "@/lib/data";

const tierImage = {
  attendant: media.tierAttendant,
  nurse: media.tierNurse,
  critical: media.tierCritical,
} as const;

export default function Home() {
  const featured = ["attendant-care", "wound-care", "tracheostomy-care"]
    .map((slug) => services.find((s) => s.slug === slug)!)
    .filter(Boolean);

  return (
    <>
      {/* Hero — asymmetric editorial grid, 72/28 split, headline lower-left */}
      <section className="container-wide pt-14 md:pt-20 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          <div className="lg:col-span-7 lg:col-start-1">
            <Reveal as="h1" className="text-hero" delayMs={40}>
              Matched to the condition —
              <br />
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>not guessed at.</em>
            </Reveal>
            <Reveal
              as="p"
              className="text-lead measure-healthcare mt-8"
              style={{ color: "var(--text-muted)" }}
              delayMs={140}
            >
              Home nursing and elder care in {siteConfig.city} — attendant, nurse, or
              ICU-experienced nurse, decided against what your relative actually needs,
              before we ever mention price. Free assessment, no upsell.
            </Reveal>
            <Reveal className="flex flex-col sm:flex-row gap-4 mt-10" delayMs={200}>
              <a
                href={`tel:${siteConfig.phonePlaceholder.replace(/\s/g, "")}`}
                className="btn btn-primary"
              >
                Call {siteConfig.phonePlaceholder}
              </a>
              <Link href="/contact" className="btn btn-secondary">
                Request care online
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal
              delayMs={100}
              className="relative aspect-[4/5] lg:aspect-[3/4] w-full overflow-hidden rounded-[14px]"
            >
              <CareImage
                asset={media.hero}
                width={640}
                height={800}
                priority
                sizes="(min-width: 1024px) 480px, 90vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Anxieties — named plainly, not decorated around */}
      <section className="section-heading-space" style={{ background: "var(--bg-panel)" }}>
        <div className="container-main">
          <Reveal as="h2" className="text-h2 measure-healthcare">
            The questions every family asks before they call anyone.
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 mt-10">
            {anxieties.map((a, i) => (
              <Reveal
                key={a}
                delayMs={i * 60}
                className="flex gap-4 pb-6"
                style={{ borderBottom: "1px solid var(--line)" }}
              >
                <span className="text-h3 font-display" style={{ color: "var(--accent)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-lg pt-1">{a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tier system */}
      <section className="section-heading-space">
        <div className="container-main">
          <Reveal as="p" className="text-eyebrow">Three tiers, honestly staffed</Reveal>
          <Reveal as="h2" className="text-h2 measure-healthcare mt-4" delayMs={60}>
            The right level of skill for the condition — never staffed down to save cost.
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {Object.entries(tierMeta)
              .sort((a, b) => a[1].order - b[1].order)
              .map(([key, meta], i) => (
                <Reveal key={key} delayMs={i * 80} className="card overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] w-full">
                    <CareImage
                      asset={tierImage[key as keyof typeof tierImage]}
                      width={420}
                      height={263}
                      sizes="(min-width: 768px) 33vw, 90vw"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <span className="tag self-start mb-5" style={{ background: meta.color }}>
                      {meta.label}
                    </span>
                    <p className="text-base" style={{ color: "var(--text-muted)" }}>
                      {meta.description}
                    </p>
                  </div>
                </Reveal>
              ))}
          </div>
          <Reveal delayMs={260} className="mt-10">
            <Link href="/services" className="btn btn-secondary">
              See every service by tier
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured services */}
      <section className="section-heading-space" style={{ background: "var(--bg-panel)" }}>
        <div className="container-main">
          <Reveal as="h2" className="text-h2">A few examples, across the range</Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {featured.map((s, i) => (
              <Reveal key={s.slug} delayMs={i * 80}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card overflow-hidden flex flex-col h-full group"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <CareImage
                      asset={tierImage[s.tier]}
                      width={420}
                      height={263}
                      sizes="(min-width: 768px) 33vw, 90vw"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <TierBadge tier={s.tier} size="sm" />
                    <h3 className="text-h3 mt-4">{s.name}</h3>
                    <p className="text-sm mt-3 flex-1" style={{ color: "var(--text-muted)" }}>
                      {s.summary}
                    </p>
                    <span
                      className="text-sm font-medium mt-5 inline-flex items-center gap-1"
                      style={{ color: "var(--accent)" }}
                    >
                      Read more
                      <ArrowRight size={15} strokeWidth={1.8} aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Care journey preview — scroll-paced vertical reveal signature */}
      <section className="section-heading-space">
        <div className="container-main">
          <Reveal as="p" className="text-eyebrow">How it works</Reveal>
          <Reveal as="h2" className="text-h2 measure-healthcare mt-4" delayMs={60}>
            Four steps. No long intake form, no guesswork on skill level.
          </Reveal>
          <div className="mt-14 max-w-2xl">
            {careJourney.map((step, i) => (
              <Reveal
                key={step.step}
                delayMs={i * 100}
                className="flex gap-6 py-7"
                style={{ borderBottom: i < careJourney.length - 1 ? "1px solid var(--line)" : "none" }}
              >
                <span
                  className="text-h3 font-display shrink-0"
                  style={{ color: "var(--text-faint)" }}
                >
                  {step.step}
                </span>
                <div>
                  <h3 className="text-h3">{step.title}</h3>
                  <p className="mt-2 measure-healthcare" style={{ color: "var(--text-muted)" }}>
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delayMs={careJourney.length * 100} className="mt-8">
            <Link href="/how-it-works" className="btn btn-secondary">
              Full detail on how it works
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaFinale />
    </>
  );
}
