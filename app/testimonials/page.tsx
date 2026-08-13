import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PlaceholderNotice from "@/components/PlaceholderNotice";
import CtaFinale from "@/components/CtaFinale";
import CareImage from "@/components/CareImage";
import { media } from "@/lib/media";
import { siteConfig, testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: `Testimonials — ${siteConfig.name}`,
  description:
    "Family accounts of the care we've provided — published only once real and consented.",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="container-main pt-14 md:pt-20 pb-6">
        <Reveal as="p" className="text-eyebrow">Testimonials</Reveal>
        <Reveal as="h1" className="text-display-2 mt-4 measure-healthcare" delayMs={60}>
          Real accounts, or clearly marked as not yet.
        </Reveal>
        <Reveal
          as="p"
          className="text-lead measure-healthcare mt-6"
          style={{ color: "var(--text-muted)" }}
          delayMs={120}
        >
          Trust in this category is built by testimonials that name a real condition and
          a real outcome — not generic five-star quotes. We would rather show you three
          honestly-labelled placeholders than one invented review.
        </Reveal>
        <div className="mt-8">
          <PlaceholderNotice>
            The three entries below are placeholders illustrating the level of detail a
            real testimonial will carry. They will be replaced with genuine, consented
            family accounts as they&apos;re collected — none of the quotes below are
            from a real patient or family.
          </PlaceholderNotice>
        </div>
      </section>

      <section className="container-main pb-10">
        <Reveal delayMs={80} className="relative w-full aspect-[21/9] overflow-hidden rounded-[14px]">
          <CareImage
            asset={media.testimonialsHeader}
            width={1200}
            height={514}
            sizes="(min-width: 1120px) 1120px, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <p className="text-xs mt-3" style={{ color: "var(--text-faint)" }}>
          Illustrative photography, not a photo of any patient or family quoted below.
        </p>
      </section>

      <section className="section-heading-space pt-0">
        <div className="container-main grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.attribution + i} delayMs={i * 90} className="card p-7 flex flex-col">
              <span
                aria-hidden
                className="text-eyebrow"
                style={{ color: "var(--accent)" }}
              >
                Placeholder
              </span>
              <p className="text-lg mt-4 flex-1" style={{ fontFamily: "var(--font-fraunces)" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 pt-6" style={{ borderTop: "1px solid var(--line)" }}>
                <p className="text-sm font-medium">{t.attribution}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>
                  {t.condition}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaFinale />
    </>
  );
}
