import { TriangleAlert } from "lucide-react";

export default function PlaceholderNotice({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-snug"
      style={{
        borderColor: "var(--tier-attendant)",
        background: "rgba(125, 95, 55, 0.14)",
        color: "var(--text-muted)",
      }}
    >
      <TriangleAlert
        size={15}
        strokeWidth={1.8}
        aria-hidden
        className="mt-px shrink-0"
        style={{ color: "var(--tier-attendant)" }}
      />
      <span>{children}</span>
    </div>
  );
}
