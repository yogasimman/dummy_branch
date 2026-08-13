"use client";

import { useEffect, useState } from "react";

/**
 * Static (never-pulsing — slop-hotlist.md #22) time-of-day reachability badge.
 * Computed client-side from the visitor's local clock. This is a signature
 * motion/interaction device for the build (see .awwwards-seed-log.md) —
 * intentionally not a live-updating ticking clock, just a settled state that
 * answers "can I reach someone right now" honestly without implying false
 * urgency or a guaranteed instant response.
 */
export default function ReachabilityBadge() {
  const [state, setState] = useState<{
    mode: "open" | "after-hours";
    label: string;
  } | null>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    const businessHours = hour >= 8 && hour < 21;
    // This is a mount-only read of the visitor's local clock (unavailable
    // during SSR), not a subscription to an external system, so there is no
    // "callback from the external system" to move this into.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({
      mode: businessHours ? "open" : "after-hours",
      label: businessHours
        ? "Phone & WhatsApp answered now"
        : "After hours — WhatsApp reaches us for urgent cases",
    });
  }, []);

  if (!state) return null;
  const { mode, label } = state;

  return (
    <span
      className="hidden sm:inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border"
      style={{
        borderColor: "var(--line-strong)",
        color: "var(--text-muted)",
        background: "var(--bg-panel)",
      }}
    >
      <span
        aria-hidden
        className="inline-block w-1.5 h-1.5 rounded-full"
        style={{
          background: mode === "open" ? "var(--tier-nurse)" : "var(--tier-attendant)",
        }}
      />
      {label}
    </span>
  );
}
