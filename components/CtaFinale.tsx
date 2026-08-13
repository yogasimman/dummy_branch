import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";
import Reveal from "./Reveal";

/**
 * The CTA finale — contrast flip per color-systems.md Step 4. Every page
 * ends here (or the equivalent Request Care panel on the contact page
 * itself). Tone is reassurance, never urgency/scarcity language, per
 * gericare-concept.md §8.
 */
export default function CtaFinale() {
  return (
    <section
      className="section-heading-space"
      style={{ background: "var(--bg-inverse)", color: "var(--text-inverse)" }}
    >
      <div className="container-main text-center">
        <Reveal as="p" className="text-eyebrow" >
          <span style={{ color: "var(--text-inverse-muted)" }}>Talk to us, no obligation</span>
        </Reveal>
        <Reveal as="h2" className="text-display-2 mt-4" delayMs={80}>
          Tell us what&apos;s needed. We&apos;ll advise honestly on the right level of care.
        </Reveal>
        <Reveal
          as="p"
          className="text-lead measure-healthcare mx-auto mt-6"
          style={{ color: "var(--text-inverse-muted)" }}
          delayMs={140}
        >
          Free assessment, no upsell. Same-day or next-day placement is the realistic
          expectation once we understand the case.
        </Reveal>
        <Reveal className="mt-10 flex flex-col sm:flex-row gap-4 justify-center" delayMs={200}>
          <a href={`tel:${siteConfig.phonePlaceholder.replace(/\s/g, "")}`} className="btn btn-on-dark">
            <Phone size={16} strokeWidth={1.8} aria-hidden />
            Call {siteConfig.phonePlaceholder}
          </a>
          <Link href="/contact" className="btn" style={{ border: "1.5px solid rgba(242,241,236,0.3)", color: "var(--text-inverse)" }}>
            Request care online
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
