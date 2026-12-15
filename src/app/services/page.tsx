import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { SERVICES } from "@/content/services";

export const metadata: Metadata = {
  title: "Electrical Services in Salem",
  description: `Complete residential and commercial electrical services in Salem by ${BUSINESS.name}: fault repair, house wiring, DB upgrades, EV chargers, inverter setup, and AMC.`,
};

export default function ServicesIndexPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
            SERVICE SPECIFICATIONS // SALEM – {BUSINESS.address.postalCode}
          </span>
          <h1 className="font-display heading-section text-white max-w-3xl">
            Residential &amp; Commercial Electrical Services
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Select a service below to inspect technical scope, supported OEM brands, safety
            execution checklist, and transparent starting labour rates.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#DCDAD3] border border-[#DCDAD3]">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="bg-white hover:bg-[#FBF8EE]/40 p-6 sm:p-8 flex flex-col justify-between gap-6 mechanical-transition"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                  <span className="font-mono-tech text-xs font-medium text-[#9A4D06]">
                    {service.tag}
                  </span>
                  <span className="font-mono-tech text-xs font-bold px-2.5 py-0.5 bg-[#F4F3EF] border border-[#DCDAD3] text-[#07111E] rounded-[2px]">
                    From {service.startingRate}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-[#0B1320] tracking-tight">
                  {service.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">{service.summary}</p>

                <ul className="space-y-2 pt-2 border-t border-[#E2E8F0]">
                  {service.specHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#0B1320]">
                      <span className="font-mono-tech text-[#15803D] font-bold">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                <Link
                  href={`/services/${service.slug}`}
                  className="group inline-flex items-center gap-2 px-4 py-2.5 bg-[#07111E] hover:bg-[#0F1D2E] text-white text-xs sm:text-sm font-semibold rounded-[2px] mechanical-transition"
                >
                  <span>View Technical Specs</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#F2B705] group-hover:translate-x-1 mechanical-transition"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#9A4D06] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </article>
          ))}

          {/* 8th Grid Cell: Direct Custom Quote */}
          <div className="bg-[#07111E] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="font-mono-tech text-xs text-[#F2B705] uppercase tracking-wider">
                CUSTOM SITE SURVEY
              </span>
              <h2 className="font-display text-2xl font-bold">
                Not Sure Which Electrical Scope You Need?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Send a photo of your switchboard or describe the fault directly to{" "}
                {BUSINESS.owner}. {BUSINESS.inspectionPolicy.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] text-sm font-bold rounded-[2px] mechanical-transition"
              >
                <span>Request Site Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-[#F2B705] text-white text-sm font-semibold rounded-[2px] mechanical-transition"
              >
                <span>Cost Estimator</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
