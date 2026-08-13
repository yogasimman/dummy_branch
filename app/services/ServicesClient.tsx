"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TierBadge from "@/components/TierBadge";
import Reveal from "@/components/Reveal";
import CareImage from "@/components/CareImage";
import { media } from "@/lib/media";
import { Tier, tierMeta, services, complementaryServices } from "@/lib/data";

const tierImage = {
  attendant: media.tierAttendant,
  nurse: media.tierNurse,
  critical: media.tierCritical,
} as const;

const filters: { key: Tier | "all"; label: string }[] = [
  { key: "all", label: "All services" },
  { key: "attendant", label: tierMeta.attendant.label },
  { key: "nurse", label: tierMeta.nurse.label },
  { key: "critical", label: tierMeta.critical.label },
];

/**
 * Tier-filter chips that cross-fade the grid — this build's third motion
 * signature (.awwwards-seed-log.md). Functional filtering, not decoration:
 * opacity/translate transition only, no layout-shift theatrics, and the
 * full list stays in the DOM (filtered via CSS) so this degrades gracefully
 * without JS-dependent content loss.
 */
export default function ServicesClient() {
  const [active, setActive] = useState<Tier | "all">("all");

  return (
    <>
      <div className="flex flex-wrap gap-3 mt-10" role="tablist" aria-label="Filter services by tier">
        {filters.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={active === f.key}
            onClick={() => setActive(f.key)}
            className="text-sm font-medium px-4 rounded-full border transition-colors inline-flex items-center"
            style={{
              minHeight: 44,
              borderColor: active === f.key ? "var(--accent)" : "var(--line-strong)",
              background: active === f.key ? "var(--accent)" : "transparent",
              color: active === f.key ? "var(--accent-contrast)" : "var(--text)",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {services.map((s) => {
          const visible = active === "all" || s.tier === active;
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              aria-hidden={!visible}
              tabIndex={visible ? 0 : -1}
              className="card overflow-hidden flex flex-row transition-all duration-300"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(6px)",
                pointerEvents: visible ? "auto" : "none",
                position: visible ? "static" : "absolute",
                width: visible ? "auto" : "1px",
                height: visible ? "auto" : "1px",
                overflow: visible ? "hidden" : "hidden",
              }}
            >
              <div className="relative w-28 sm:w-36 shrink-0">
                <CareImage
                  asset={tierImage[s.tier]}
                  width={144}
                  height={200}
                  sizes="144px"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 min-w-0">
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
          );
        })}
      </div>

      <div className="mt-20">
        <Reveal as="h2" className="text-h2">Also part of the broader care picture</Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {complementaryServices.map((c, i) => (
            <Reveal key={c.name} delayMs={i * 80} className="p-6 rounded-[14px]" style={{ background: "var(--bg-panel)" }}>
              <h3 className="text-h3">{c.name}</h3>
              <p className="text-sm mt-2" style={{ color: "var(--text-muted)" }}>{c.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
