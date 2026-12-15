import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  ChevronRight,
  ShieldCheck,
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

      {/* Header */}
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400">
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

          <h1 className="font-display heading-section text-white max-w-3xl">
            {service.title} in Salem
          </h1>
          <p className="text-slate-300 max-w-[60ch] text-base leading-relaxed">
            {service.summary}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns */}
          <div className="lg:col-span-7 space-y-8">
            {/* Plain-English Intro */}
            <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                How We Help
              </h2>
              <div className="space-y-3 text-base text-[#334155] leading-relaxed max-w-[65ch]">
                {service.introParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-[#475569]">Starting labour rate</span>
                <span className="font-mono-tech font-bold text-[#07111E]">
                  {service.startingRate} — {service.rateUnit}
                </span>
              </div>
            </div>

            {/* Common Signs */}
            <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Common Signs You Need This Service
              </h2>
              <ul className="space-y-3">
                {service.symptomsSolved.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-2.5 text-base text-[#0F172A]">
                    <AlertCircle
                      className="w-4 h-4 text-[#9A4D06] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What Is Included */}
            <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                What Is Included in Our Work
              </h2>
              <ol className="space-y-3">
                {service.executionChecklist.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-base text-[#0F172A]">
                    <span className="font-mono-tech text-xs font-bold px-2 py-0.5 bg-[#F4F3EF] border border-[#DCDAD3] text-[#07111E] rounded-[2px] shrink-0 mt-1">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Safety & Quality Checks */}
            <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-4">
              <div className="flex items-center gap-2 text-[#15803D]">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#07111E]">
                  Safety &amp; Quality Checks We Perform
                </h2>
              </div>
              <ul className="space-y-3">
                {service.safetyStandards.map((std) => (
                  <li key={std} className="flex items-start gap-2.5 text-base text-[#334155]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#15803D] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{std}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#E2E8F0] text-xs text-[#475569]">
                Trusted brands we work with:{" "}
                <span className="font-medium text-[#07111E]">
                  {service.brandsSupported.join(", ")}
                </span>
              </div>
            </div>

            {/* Helpful FAQs */}
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                Frequently Asked Questions
              </h2>
              <ServiceAccordion items={service.faqs} />
            </div>
          </div>

          {/* Right 5 Columns */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="bg-[#07111E] text-white rounded-[4px] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold">
                Book {service.shortTitle}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Call {BUSINESS.owner} directly or share a quick WhatsApp photo of your switchboard
                or DB box.
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] font-bold text-sm rounded-[4px] font-mono-tech mechanical-transition"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0F1D2E] hover:bg-slate-800 border border-white/20 text-white font-semibold text-sm rounded-[4px] mechanical-transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
                  <span>WhatsApp for This Service</span>
                </a>
              </div>
            </div>

            <QuoteForm
              mode="compact"
              defaultService={mapSlugToServiceOption(service.title)}
              heading="Request a Callback"
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
