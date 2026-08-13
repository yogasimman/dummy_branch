import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";

/**
 * Non-negotiables.md rule 14 — nav and primary CTA within one thumb-reach at
 * every scroll position on mobile. This persists across the whole scroll,
 * independent of the header (which scrolls with the page on small screens
 * via the header's own sticky positioning at the top — this bar anchors the
 * bottom so both the "look something up" and "act now" affordances stay
 * reachable without hunting).
 */
export default function MobileStickyCta() {
  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-4 py-3 flex gap-3"
      style={{ borderColor: "var(--line)", background: "rgba(246, 245, 241, 0.97)" }}
    >
      <a
        href={`tel:${siteConfig.phonePlaceholder.replace(/\s/g, "")}`}
        className="btn btn-secondary flex-1"
      >
        <Phone size={16} strokeWidth={1.8} aria-hidden />
        Call
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsappPlaceholder.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary flex-1"
      >
        <MessageCircle size={16} strokeWidth={1.8} aria-hidden />
        WhatsApp
      </a>
    </div>
  );
}
