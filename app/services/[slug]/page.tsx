import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import TierBadge from "@/components/TierBadge";
import CtaFinale from "@/components/CtaFinale";
import CareImage from "@/components/CareImage";
import { media } from "@/lib/media";
import { getService, services, siteConfig, tierMeta } from "@/lib/data";

const tierImage = {
  attendant: media.tierAttendant,
  nurse: media.tierNurse,
  critical: media.tierCritical,
} as const;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.name} — ${siteConfig.name}`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services
    .filter((s) => s.tier === service.tier && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <section className="container-main pt-14 md:pt-20 pb-10">
        <Reveal as="p" className="text-sm">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5"
            style={{ color: "var(--text-muted)" }}
          >
            <ArrowLeft size={15} strokeWidth={1.8} aria-hidden />
            All services
          </Link>
        </Reveal>
        <Reveal className="mt-6" delayMs={40}>
          <TierBadge tier={service.tier} />
        </Reveal>
        <Reveal as="h1" className="text-display-2 mt-5 measure-healthcare" delayMs={80}>
          {service.name}
        </Reveal>
        <Reveal
          as="p"
          className="text-lead measure-healthcare mt-6"
          style={{ color: "var(--text-muted)" }}
          delayMs={140}
        >
          {service.description}
        </Reveal>
      </section>

      <section className="container-main pb-10">
        <Reveal delayMs={100} className="relative w-full aspect-[21/9] overflow-hidden rounded-[14px]">
          <CareImage
            asset={tierImage[service.tier]}
            width={1200}
            height={514}
            sizes="(min-width: 1120px) 1120px, 100vw"
            priority
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
      </section>

      <section className="container-main pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            <Reveal>
              <h2 className="text-h3">Who this is for</h2>
              <p className="mt-3 measure-healthcare" style={{ color: "var(--text-muted)" }}>
                {service.whoItsFor}
              </p>
            </Reveal>

            <Reveal delayMs={60}>
              <h2 className="text-h3">What&apos;s included</h2>
              <ul className="mt-4 space-y-3">
                {service.whatsIncluded.map((item) => (
                  <li key={item} className="flex gap-3 text-base">
                    <Check
                      size={18}
                      strokeWidth={2}
                      aria-hidden
                      className="shrink-0 mt-0.5"
                      style={{ color: "var(--accent)" }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delayMs={120}
              className="rounded-[14px] p-6"
              style={{ background: "var(--bg-panel)" }}
            >
              <h2 className="text-h3">Not the right fit if…</h2>
              <p className="mt-3 measure-healthcare" style={{ color: "var(--text-muted)" }}>
                {service.notThisIf}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-1">
            <Reveal className="card p-6 sticky top-24" delayMs={80}>
              <p className="text-eyebrow">Staffing</p>
              <p className="text-base mt-3">{service.staffing}</p>
              <hr className="divider my-6" />
              <p className="text-eyebrow">Care tier</p>
              <p className="text-base mt-3" style={{ color: "var(--text-muted)" }}>
                {tierMeta[service.tier].description}
              </p>
              <hr className="divider my-6" />
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${siteConfig.phonePlaceholder.replace(/\s/g, "")}`}
                  className="btn btn-primary w-full"
                >
                  Call to discuss this case
                </a>
                <Link href="/contact" className="btn btn-secondary w-full">
                  Request care online
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <Reveal as="h2" className="text-h3">
              Other {tierMeta[service.tier].label.toLowerCase()} services
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {related.map((s, i) => (
                <Reveal key={s.slug} delayMs={i * 80}>
                  <Link href={`/services/${s.slug}`} className="card p-6 flex flex-col h-full">
                    <TierBadge tier={s.tier} size="sm" />
                    <h3 className="text-h3 mt-4">{s.name}</h3>
                    <p className="text-sm mt-3 flex-1" style={{ color: "var(--text-muted)" }}>
                      {s.summary}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      <CtaFinale />
    </>
  );
}
