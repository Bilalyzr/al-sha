import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { SALEM_AREAS } from "@/content/areas";
import { QuoteForm } from "@/components/interactive/QuoteForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildElectricianSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Al-Sha Electric Work — Salem (636005)",
  description: `Call ${BUSINESS.phoneDisplay}, message on WhatsApp, or submit a fault photo for direct electrical service in Salem – ${BUSINESS.address.postalCode}.`,
};

export default function ContactPage() {
  const waHref = buildWhatsAppLink(
    "Hi Althaf, I would like to book an electrical inspection/quote in Salem."
  );

  return (
    <div className="bg-[#F4F3EF]">
      <JsonLd data={buildElectricianSchema()} />

      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
            DIRECT CONTACT HUB // SALEM – {BUSINESS.address.postalCode}
          </span>
          <h1 className="font-display heading-section text-white max-w-3xl">
            Book an Inspection or Send a Fault Photo
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Reach {BUSINESS.owner} directly by phone, WhatsApp, or the quote form below.{" "}
            {BUSINESS.inspectionPolicy.summary}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Cols */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 space-y-4">
              <span className="font-mono-tech text-xs uppercase text-[#9A4D06]">
                DIRECT CHANNELS
              </span>
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                Call, WhatsApp or Email
              </h2>

              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-between p-4 bg-[#FBF8EE] border border-[#07111E] rounded-[2px] hover:bg-[#F2B705]/20 mechanical-transition"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#9A4D06]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-[#9A4D06]">Direct Call</div>
                    <div className="font-mono-tech text-base font-bold text-[#07111E]">
                      {BUSINESS.phoneDisplay}
                    </div>
                  </div>
                </div>
                <span className="font-mono-tech text-xs font-bold text-[#07111E]">CALL →</span>
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-[#07111E] text-white rounded-[2px] hover:bg-[#0F1D2E] mechanical-transition"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-slate-300">WhatsApp Business</div>
                    <div className="text-sm font-bold">Send DB / Fault Photo</div>
                  </div>
                </div>
                <span className="font-mono-tech text-xs font-semibold text-[#F2B705]">OPEN →</span>
              </a>

              <a
                href={BUSINESS.emailHref}
                className="flex items-center gap-3 p-4 border border-[#DCDAD3] rounded-[2px] hover:border-[#07111E] mechanical-transition"
              >
                <Mail className="w-5 h-5 text-[#475569] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs text-[#475569]">Official Email</div>
                  <div className="text-sm font-medium text-[#0B1320] truncate">
                    {BUSINESS.email}
                  </div>
                </div>
              </a>
            </div>

            <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 space-y-5">
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#9A4D06] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#07111E] block">Base Location</span>
                    <span className="text-[#475569]">{BUSINESS.address.display}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pt-3 border-t border-[#E2E8F0]">
                  <Clock className="w-4 h-4 text-[#9A4D06] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#07111E] block">Service Hours</span>
                    <span className="text-[#475569] block">{BUSINESS.hours.standard}</span>
                    <span className="text-xs font-medium text-[#15803D]">
                      {BUSINESS.hours.emergency}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0]">
                <h3 className="font-mono-tech text-xs uppercase text-[#475569] mb-2.5">
                  Primary Salem Coverage
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SALEM_AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/service-areas/${area.slug}`}
                      className="px-2.5 py-1 bg-[#F4F3EF] border border-[#DCDAD3] hover:border-[#07111E] text-xs text-[#0B1320] rounded-[2px] mechanical-transition"
                    >
                      {area.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols */}
          <div id="quote-form" className="lg:col-span-7 scroll-mt-24">
            <QuoteForm
              mode="full"
              heading="QUOTE & FAULT INSPECTION REQUEST"
              subheading="Share your locality, issue, and an optional photo of your DB panel or switchboard."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
