import { HeartHandshake, Stethoscope, Activity } from "lucide-react";
import { Tier, tierMeta } from "@/lib/data";

const tierIcon: Record<Tier, typeof HeartHandshake> = {
  attendant: HeartHandshake,
  nurse: Stethoscope,
  critical: Activity,
};

export default function TierBadge({ tier, size = "md" }: { tier: Tier; size?: "sm" | "md" }) {
  const meta = tierMeta[tier];
  const Icon = tierIcon[tier];
  const iconSize = size === "sm" ? 13 : 14;
  return (
    <span
      className="tag"
      style={{
        background: meta.color,
        fontSize: size === "sm" ? "0.75rem" : "0.8125rem",
        padding: size === "sm" ? "4px 12px" : "6px 14px",
      }}
    >
      <Icon size={iconSize} strokeWidth={2} aria-hidden />
      {meta.short}
    </span>
  );
}
