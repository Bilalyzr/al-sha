import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { BUSINESS, SALEM_AREA_OPTIONS, buildWhatsAppLink } from "@/config/business";
import { SALEM_AREAS, getAreaBySlug } from "@/content/areas";
import { getServiceBySlug } from "@/content/services";
import { QuoteForm } from "@/components/interactive/QuoteForm";
import { ServiceAccordion } from "@/components/interactive/ServiceAccordion";

interface AreaPageProps {
  params: Promise<{ area: string }>;
}

export function generateStaticParams() {
  return SALEM_AREAS.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({
  params,
}: AreaPageProps): Promise<Metadata> {
  const { area } = await params;
  const locality = getAreaBySlug(area);
  if (!locality) return {};
  return {
    title: locality.headline,
    description: locality.metaDescription,
  };
}

function mapAreaToOption(name: string): (typeof SALEM_AREA_OPTIONS)[number] {
  const match = SALEM_AREA_OPTIONS.find((opt) =>
    opt.toLowerCase().includes(name.split(" ")[0].toLowerCase())
  );
  return match ?? "Other Salem Area";
}

export default async function ServiceAreaPage({ params }: AreaPageProps) {
  const { area } = await params;
  const locality = getAreaBySlug(area);
  if (!locality) notFound();

  const waHref = buildWhatsAppLink(locality.whatsappMessage);
  const recommended = locality.recommendedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="font-mono-tech text-xs text-[#F2B705]">
            {locality.name} · PIN {locality.pin} · Arrival {locality.eta}
          </p>
          <h1 className="font-display heading-section text-white max-w-3xl">
            {locality.headline}
          </h1>
          <p className="text-base text-slate-300 max-w-[62ch] leading-relaxed">
            {locality.corridorContext}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] font-bold text-sm rounded-[4px] font-mono-tech mechanical-transition"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F1D2E] hover:bg-slate-800 border border-white/20 text-white font-semibold text-sm rounded-[4px] mechanical-transition"
            >
              <MessageCircle className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
              <span>WhatsApp in {locality.name}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Homes &amp; Businesses We Serve in {locality.name}
              </h2>
              <p className="text-base text-[#334155] leading-relaxed">
                {locality.propertyProfile}
              </p>
            </div>

            <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Common Electrical Needs in {locality.name}
              </h2>
              <ul className="space-y-3">
                {locality.commonElectricalIssues.map((issue) => (
                  <li key={issue} className="flex items-start gap-2.5 text-base text-[#0F172A]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#15803D] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Popular Services in {locality.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recommended.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group bg-white border border-[#DCDAD3] hover:border-[#07111E] rounded-[4px] p-5 flex flex-col justify-between gap-3 mechanical-transition"
                  >
                    <h3 className="font-display font-bold text-sm text-[#07111E]">
                      {svc.shortTitle}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A4D06]">
                      <span>View details</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 group-hover:translate-x-1 mechanical-transition"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                {locality.name} FAQs
              </h2>
              <ServiceAccordion items={locality.faqs} />
            </div>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <QuoteForm
              mode="compact"
              defaultArea={mapAreaToOption(locality.name)}
              heading={`Book Electrician in ${locality.name}`}
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
