import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  ShieldCheck,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { BUSINESS, SERVICE_TYPE_OPTIONS, buildWhatsAppLink } from "@/config/business";
import { SERVICES, getServiceBySlug } from "@/content/services";
import { QuoteForm } from "@/components/interactive/QuoteForm";
import { ServiceAccordion } from "@/components/interactive/ServiceAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/schema";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} in Salem`,
    description: `${service.summary} Starting from ${service.startingRate}. Direct service across Salem – ${BUSINESS.address.postalCode} by ${BUSINESS.owner}.`,
  };
}

function mapSlugToServiceOption(
  title: string
): (typeof SERVICE_TYPE_OPTIONS)[number] {
  const match = SERVICE_TYPE_OPTIONS.find(
    (opt) => opt.toLowerCase() === title.toLowerCase()
  );
  return match ?? "Electrical Repairs & Troubleshooting";
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const waHref = buildWhatsAppLink(service.whatsappMessage);
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.shortTitle, url: `/services/${service.slug}` },
  ];

  return (
    <div className="bg-[#F4F3EF]">
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd data={buildFaqSchema(service.faqs)} />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      {/* Editorial Header Band */}
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono-tech text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#F2B705] truncate">{service.shortTitle}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs px-2.5 py-1 bg-[#0F1D2E] border border-white/15 text-[#F2B705] rounded-[2px]">
              {service.tag}
            </span>
            <span className="font-mono-tech text-xs text-slate-300">
              STARTING {service.startingRate} · {service.rateUnit}
            </span>
          </div>

          <h1 className="font-display heading-section text-white max-w-3xl">
            {service.title} in Salem
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            {service.summary}
          </p>
        </div>
      </section>

      {/* 8/4 Editorial Layout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 sm:p-8 space-y-4">
              <span className="font-mono-tech text-xs uppercase text-[#9A4D06]">
                DIAGNOSTIC SCOPE
              </span>
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Problems &amp; Symptoms Solved
              </h2>
              <ul className="divide-y divide-[#E2E8F0]">
                {service.symptomsSolved.map((symptom) => (
                  <li key={symptom} className="py-3 flex items-start gap-3 text-sm text-[#0B1320]">
                    <AlertCircle
                      className="w-4 h-4 text-[#9A4D06] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="font-mono-tech text-xs uppercase text-[#9A4D06]">
                  FIELD EXECUTION
                </span>
                <h2 className="font-display text-xl font-bold text-[#07111E]">
                  Execution &amp; Safety Checklist
                </h2>
              </div>

              <ol className="divide-y divide-[#E2E8F0]">
                {service.executionChecklist.map((step, idx) => (
                  <li key={step} className="py-3 flex items-start gap-3 text-sm text-[#0B1320]">
                    <span className="font-mono-tech text-xs font-bold px-2 py-0.5 bg-[#F4F3EF] border border-[#DCDAD3] text-[#07111E] rounded-[2px] shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="pt-5 border-t border-[#DCDAD3] space-y-3">
                <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[#15803D] font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Mandatory Safety Standards</span>
                </h3>
                <ul className="space-y-2">
                  {service.safetyStandards.map((std) => (
                    <li key={std} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Brands & Rate Ledger */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DCDAD3] border border-[#DCDAD3]">
              <div className="bg-white p-6 space-y-3">
                <span className="font-mono-tech text-xs uppercase text-[#9A4D06]">
                  OEM SWITCHGEAR &amp; CABLES
                </span>
                <h2 className="font-display text-base font-bold text-[#07111E]">
                  Supported Brands
                </h2>
                <div className="flex flex-wrap gap-2">
                  {service.brandsSupported.map((brand) => (
                    <span
                      key={brand}
                      className="px-2.5 py-1 bg-[#F4F3EF] border border-[#DCDAD3] font-mono-tech text-xs text-[#0B1320] rounded-[2px]"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-[#FBF8EE] p-6 space-y-2">
                <span className="font-mono-tech text-xs uppercase text-[#9A4D06]">
                  STARTING LABOUR RATE
                </span>
                <div className="font-mono-tech text-2xl font-bold text-[#07111E]">
                  {service.startingRate}
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {service.rateUnit}. {BUSINESS.inspectionPolicy.summary}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Technical FAQs
              </h2>
              <ServiceAccordion items={service.faqs} />
            </div>
          </div>

          {/* Right 4 Columns: Sticky Direct Specialist Card + Dispatch Form */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-[#07111E] text-white border border-[#07111E] rounded-[2px] p-6 space-y-4">
              <span className="font-mono-tech text-[11px] text-[#F2B705] uppercase tracking-wider">
                DIRECT SPECIALIST
              </span>
              <h2 className="font-display text-lg font-bold">
                Book {service.shortTitle}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Speak directly with {BUSINESS.owner} or share a photo of your switchboard/DB on
                WhatsApp.
              </p>
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] font-bold text-sm rounded-[2px] font-mono-tech mechanical-transition"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0F1D2E] hover:bg-slate-800 border border-white/20 text-white font-semibold text-sm rounded-[2px] mechanical-transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
                  <span>WhatsApp for This Service</span>
                </a>
              </div>
            </div>

            <QuoteForm
              mode="compact"
              defaultService={mapSlugToServiceOption(service.title)}
              heading="SITE CALLBACK REQUEST"
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
