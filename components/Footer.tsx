import Link from "next/link";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg-inverse)", color: "var(--text-inverse-muted)" }}>
      <div className="container-wide py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div
            className="text-h3 font-semibold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", color: "var(--text-inverse)" }}
          >
            Continuum Home Care
          </div>
          <p className="measure-healthcare text-sm leading-relaxed">
            Home nursing and elder care in {siteConfig.city}, matched to the condition —
            attendant, nurse, or ICU-experienced nurse — not guessed at, not upsold.
          </p>
          <p className="text-xs mt-6 opacity-80">{siteConfig.addressPlaceholder}</p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest mb-4 opacity-70">Site</div>
          <ul className="space-y-3 text-sm">
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/how-it-works">How it works</Link></li>
            <li><Link href="/about">About &amp; trust</Link></li>
            <li><Link href="/testimonials">Testimonials</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/contact">Request care</Link></li>
          </ul>
        </div>

        <div className="min-w-0">
          <div className="text-xs uppercase tracking-widest mb-4 opacity-70">Reach us</div>
          <ul className="space-y-3 text-sm min-w-0">
            <li>
              <a
                href={`tel:${siteConfig.phonePlaceholder.replace(/\s/g, "")}`}
                className="flex items-start gap-2"
              >
                <Phone size={14} strokeWidth={1.8} aria-hidden className="mt-0.5 shrink-0" />
                <span>{siteConfig.phonePlaceholder} <span className="opacity-60">(placeholder)</span></span>
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${siteConfig.whatsappPlaceholder.replace(/[^0-9]/g, "")}`}
                className="flex items-start gap-2"
              >
                <MessageCircle size={14} strokeWidth={1.8} aria-hidden className="mt-0.5 shrink-0" />
                <span>WhatsApp <span className="opacity-60">(placeholder)</span></span>
              </a>
            </li>
            <li className="opacity-80 flex items-start gap-2 min-w-0">
              <Mail size={14} strokeWidth={1.8} aria-hidden className="mt-0.5 shrink-0" />
              <span className="break-words min-w-0">{siteConfig.emailPlaceholder} <span className="opacity-60">(placeholder)</span></span>
            </li>
          </ul>
        </div>
      </div>

      <div className="divider" style={{ background: "rgba(242,241,236,0.12)" }} />

      <div className="container-wide py-6 flex flex-col md:flex-row gap-3 justify-between text-xs opacity-70">
        <p>{siteConfig.registrationPlaceholder}</p>
        <p>© {new Date().getFullYear()} Continuum Home Care. Concept build — not a live registered service yet.</p>
      </div>
    </footer>
  );
}
