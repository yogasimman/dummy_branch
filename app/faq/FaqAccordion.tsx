"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl">
      {faqs.map((f, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={f.question} style={{ borderBottom: "1px solid var(--line)" }}>
            <button
              className="w-full flex items-center justify-between gap-6 py-6 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              <span className="text-h3" style={{ fontSize: "1.15rem" }}>
                {f.question}
              </span>
              <Plus
                size={20}
                strokeWidth={1.8}
                aria-hidden
                className="shrink-0 transition-transform duration-200"
                style={{
                  color: "var(--accent)",
                  transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                }}
              />
            </button>
            <div
              style={{
                display: "grid",
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                transition: "grid-template-rows 260ms var(--ease-out)",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <p
                  className="pb-6 measure-healthcare"
                  style={{ color: "var(--text-muted)" }}
                >
                  {f.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
