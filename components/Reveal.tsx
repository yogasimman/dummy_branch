"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-reveal wrapper. Content is visible at rest (non-negotiables.md #1) —
 * the hidden state is applied only after this client component mounts and
 * confirms the element is out of view, never via static CSS. Respects
 * prefers-reduced-motion by never entering the pending state at all.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delayMs = 0,
  style,
}: {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  delayMs?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "pending" | "in">("static");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const el = ref.current;
    if (!el) return;

    setState("pending");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.setTimeout(() => setState("in"), delayMs);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={style}
      data-reveal={state === "static" ? undefined : state}
    >
      {children}
    </Tag>
  );
}
