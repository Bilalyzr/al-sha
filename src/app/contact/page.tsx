import type { Metadata } from "next";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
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

      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-display heading-section text-white">Contact {BUSINESS.owner}</h1>
          <p className="text-slate-300 max-w-[60ch] text-base leading-relaxed">
            Call directly on {BUSINESS.phoneDisplay}, send a photo of your switchboard on WhatsApp
            for a faster estimate, or leave your details below and we will get back to you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center justify-between p-5 bg-[#FBF8EE] border border-[#07111E] rounded-[4px] hover:bg-[#F2B705]/20 mechanical-transition"
            >
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#9A4D06]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-[#9A4D06]">Call Directly</div>
                  <div className="font-mono-tech text-base font-bold text-[#07111E]">
                    {BUSINESS.phoneDisplay}
                  </div>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#07111E]">Call →</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 bg-[#07111E] text-white rounded-[4px] hover:bg-[#102033] mechanical-transition"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-300">WhatsApp</div>
                  <div className="text-sm font-bold">Send Switchboard Photo</div>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#F2B705]">Open →</span>
            </a>

            <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-5 space-y-3 text-sm text-[#334155]">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9A4D06] shrink-0" aria-hidden="true" />
                <a href={BUSINESS.emailHref} className="hover:text-[#07111E] break-all">
                  {BUSINESS.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9A4D06] shrink-0 mt-1" aria-hidden="true" />
                <span>{BUSINESS.address.display}</span>
              </div>
              <p className="text-xs text-[#475569] pt-2 border-t border-[#E2E8F0]">
                {BUSINESS.hours.standard} · {BUSINESS.hours.emergency}
              </p>
            </div>
          </div>

          <div id="quote-form" className="lg:col-span-7 scroll-mt-24">
            <QuoteForm mode="full" heading="Request a Site Visit or Quote" />
          </div>
        </div>
      </section>
    </div>
  );
}
