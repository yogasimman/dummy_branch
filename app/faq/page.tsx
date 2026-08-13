import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CtaFinale from "@/components/CtaFinale";
import FaqAccordion from "./FaqAccordion";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: `FAQ — ${siteConfig.name}`,
  description:
    "Direct answers to the questions families ask before they call — tiering, timing, fit, reachability, and scope.",
};

export default function FaqPage() {
  return (
    <>
      <section className="container-main pt-14 md:pt-20 pb-6">
        <Reveal as="p" className="text-eyebrow">FAQ</Reveal>
        <Reveal as="h1" className="text-display-2 mt-4 measure-healthcare" delayMs={60}>
          Answered plainly, before you have to ask.
        </Reveal>
      </section>

      <section className="section-heading-space pt-6">
        <div className="container-main">
          <FaqAccordion />
        </div>
      </section>

      <CtaFinale />
    </>
  );
}
