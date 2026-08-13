"use client";

import { useState } from "react";
import { Send, CircleCheck } from "lucide-react";
import { siteConfig } from "@/lib/data";

/**
 * First-ask form capped at 3 fields (vertical-guardrails.md — Healthcare).
 * No backend exists yet for this concept build, so submission composes a
 * mailto: to the (placeholder) care address rather than silently pretending
 * to succeed — an honest, functional fallback rather than a fake success
 * state (non-negotiables.md).
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Care enquiry — ${name || "no name given"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone / WhatsApp: ${contact}\nCondition / urgency: ${note}`
    );
    window.location.href = `mailto:${siteConfig.emailPlaceholder}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-7 md:p-8 flex flex-col gap-5">
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Your name
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mt-2 rounded-lg px-4 py-3 text-base"
          style={{ border: "1.5px solid var(--line-strong)", background: "var(--bg)" }}
          placeholder="e.g. Priya Raman"
        />
      </div>
      <div>
        <label htmlFor="contact" className="text-sm font-medium">
          Phone or WhatsApp number
        </label>
        <input
          id="contact"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="w-full mt-2 rounded-lg px-4 py-3 text-base"
          style={{ border: "1.5px solid var(--line-strong)", background: "var(--bg)" }}
          placeholder="e.g. +91 90000 00000"
        />
      </div>
      <div>
        <label htmlFor="note" className="text-sm font-medium">
          What&apos;s the condition, and how urgent is it?
        </label>
        <textarea
          id="note"
          required
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full mt-2 rounded-lg px-4 py-3 text-base"
          style={{ border: "1.5px solid var(--line-strong)", background: "var(--bg)" }}
          placeholder="A sentence or two is enough — we'll ask follow-up questions on the call."
        />
      </div>

      <button type="submit" className="btn btn-primary w-full mt-2">
        <Send size={16} strokeWidth={1.8} aria-hidden />
        Send this to us
      </button>

      {sent && (
        <p className="text-sm flex items-start gap-2" style={{ color: "var(--tier-nurse)" }}>
          <CircleCheck size={16} strokeWidth={1.8} aria-hidden className="mt-0.5 shrink-0" />
          Your email app should have opened with this pre-filled — if it didn&apos;t,
          call or WhatsApp us directly using the numbers above.
        </p>
      )}
    </form>
  );
}
