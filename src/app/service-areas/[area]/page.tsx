import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { BUSINESS, SALEM_AREA_OPTIONS, buildWhatsAppLink } from "@/config/business";
import { SALEM_AREAS, getAreaBySlug } from "@/content/areas";
import { getServiceBySlug } from "@/content/services";
import { QuoteForm } from "@/components/interactive/QuoteForm";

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
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0F1D2E] border border-white/15 text-[#F2B705] rounded-[2px]">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{locality.name.toUpperCase()} {"//"} PIN {locality.pin}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
              <span>DISPATCH ETA: {locality.eta}</span>
            </span>
          </div>

          <h1 className="font-display heading-section text-white max-w-3xl">
            {locality.headline}
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            {locality.corridorContext}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] font-bold text-sm rounded-[2px] font-mono-tech mechanical-transition"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F1D2E] hover:bg-slate-800 border border-white/20 text-white font-semibold text-sm rounded-[2px] mechanical-transition"
            >
              <MessageCircle className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
              <span>WhatsApp for {locality.name}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 sm:p-8 space-y-3">
              <span className="font-mono-tech text-xs uppercase text-[#9A4D06]">
                LOCAL BUILDING PROFILE
              </span>
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Properties We Serve in {locality.name}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {locality.propertyProfile}
              </p>
            </div>

            <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 sm:p-8 space-y-4">
              <span className="font-mono-tech text-xs uppercase text-[#9A4D06]">
                FIELD DIAGNOSTICS
              </span>
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Common Electrical Issues Resolved in {locality.name}
              </h2>
              <ul className="divide-y divide-[#E2E8F0]">
                {locality.commonElectricalIssues.map((issue) => (
                  <li key={issue} className="py-3 flex items-start gap-2.5 text-sm text-[#0B1320]">
                    <AlertCircle
                      className="w-4 h-4 text-[#9A4D06] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Most Requested Services in {locality.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#DCDAD3] border border-[#DCDAD3]">
                {recommended.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group bg-white hover:bg-[#FBF8EE]/60 p-5 flex flex-col justify-between gap-4 mechanical-transition"
                  >
                    <div>
                      <span className="font-mono-tech text-[11px] text-[#9A4D06]">
                        {svc.index} {"//"}
                      </span>
                      <h3 className="font-display font-bold text-sm text-[#07111E] mt-1">
                        {svc.shortTitle}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono-tech font-bold text-[#07111E]">
                      <span>From {svc.startingRate}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#9A4D06] group-hover:translate-x-1 mechanical-transition"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <QuoteForm
              mode="compact"
              defaultArea={mapAreaToOption(locality.name)}
              heading={`DISPATCH — ${locality.name.toUpperCase()}`}
              subheading={`Direct inspection from ${BUSINESS.address.corridor}.`}
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
