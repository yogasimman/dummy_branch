import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CtaFinale from "@/components/CtaFinale";
import ServicesClient from "./ServicesClient";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: `Services — ${siteConfig.name}`,
  description:
    "Every home nursing and elder care service, grouped honestly by the skill level required — attendant, nurse, or ICU-experienced nurse.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="container-main pt-14 md:pt-20 pb-4">
        <Reveal as="p" className="text-eyebrow">Services</Reveal>
        <Reveal as="h1" className="text-display-2 mt-4 measure-healthcare" delayMs={60}>
          Grouped by the skill your relative actually needs.
        </Reveal>
        <Reveal
          as="p"
          className="text-lead measure-healthcare mt-6"
          style={{ color: "var(--text-muted)" }}
          delayMs={120}
        >
          Not every task needs a nurse, and some tasks need one with critical-care
          experience — the tier below is the honest answer, decided before staffing,
          not after.
        </Reveal>
      </section>

      <section className="container-main pb-16 md:pb-24">
        <ServicesClient />
      </section>

      <CtaFinale />
    </>
  );
}
