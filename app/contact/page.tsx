import type { Metadata } from "next";
import { Phone, MessageCircle, ArrowRight, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import PlaceholderNotice from "@/components/PlaceholderNotice";
import ContactForm from "./ContactForm";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: `Request care — ${siteConfig.name}`,
  description:
    "Reach a human by phone or WhatsApp, any hour, for an urgent case — or send a short note if you're still deciding.",
};

export default function ContactPage() {
  return (
    <>
      <section className="container-main pt-14 md:pt-20 pb-6">
        <Reveal as="p" className="text-eyebrow">Request care</Reveal>
        <Reveal as="h1" className="text-display-2 mt-4 measure-healthcare" delayMs={60}>
          Tell us what&apos;s needed. We&apos;ll advise honestly.
        </Reveal>
        <Reveal
          as="p"
          className="text-lead measure-healthcare mt-6"
          style={{ color: "var(--text-muted)" }}
          delayMs={120}
        >
          If this is urgent, calling or messaging WhatsApp directly is faster than a
          form — a person answers, not a queue. If you&apos;re still deciding, the short
          form below is enough to start.
        </Reveal>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-main grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Reveal className="flex flex-col gap-4">
            <a
              href={`tel:${siteConfig.phonePlaceholder.replace(/\s/g, "")}`}
              className="card p-7 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <Phone size={20} strokeWidth={1.8} aria-hidden style={{ color: "var(--accent)" }} />
                <div>
                  <p className="text-eyebrow">Call — fastest for urgent cases</p>
                  <p className="text-h3 mt-2">{siteConfig.phonePlaceholder}</p>
                </div>
              </div>
              <ArrowRight size={18} strokeWidth={1.8} aria-hidden style={{ color: "var(--accent)" }} />
            </a>

            <a
              href={`https://wa.me/${siteConfig.whatsappPlaceholder.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-7 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <MessageCircle size={20} strokeWidth={1.8} aria-hidden style={{ color: "var(--accent)" }} />
                <div>
                  <p className="text-eyebrow">WhatsApp — reaches us after hours too</p>
                  <p className="text-h3 mt-2">{siteConfig.whatsappPlaceholder}</p>
                </div>
              </div>
              <ArrowRight size={18} strokeWidth={1.8} aria-hidden style={{ color: "var(--accent)" }} />
            </a>

            <div className="mt-2">
              <PlaceholderNotice>
                The phone number, WhatsApp number, and email above are placeholders —
                {" "}{siteConfig.name}&apos;s real, verified contact channels will replace
                these before launch.
              </PlaceholderNotice>
            </div>

            <div className="mt-6 flex gap-3">
              <MapPin size={18} strokeWidth={1.8} aria-hidden className="mt-0.5 shrink-0" style={{ color: "var(--text-faint)" }} />
              <div>
                <p className="text-sm font-medium">Service area</p>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                  {siteConfig.addressPlaceholder}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
