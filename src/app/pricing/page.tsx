import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Phone } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { STARTING_RATE_CARD } from "@/content/pricing";
import { CostEstimator } from "@/components/interactive/CostEstimator";

export const metadata: Metadata = {
  title: "Transparent Electrical Pricing & Cost Estimator in Salem",
  description: `Clear starting labour rates and 3-step electrical cost estimator for Salem homeowners. ${BUSINESS.inspectionPolicy.summary}`,
};

export default function PricingPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
            TRANSPARENT PRICING // SALEM – {BUSINESS.address.postalCode}
          </span>
          <h1 className="font-display heading-section text-white max-w-3xl">
            Clear Starting Rates &amp; Labour Cost Estimator
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Upfront written scope before any work starts. Configure your job below or inspect our
            standard Salem starting rate card.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
        {/* Inspection Fee & Warranty Callout */}
        <div className="bg-[#FBF8EE] border border-[#07111E] rounded-[2px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#9A4D06] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#07111E]">
                {BUSINESS.inspectionPolicy.summary}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                {BUSINESS.warrantyPolicy.summary}
              </p>
            </div>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#07111E] hover:bg-[#0F1D2E] text-white text-sm font-semibold rounded-[2px] shrink-0 font-mono-tech mechanical-transition"
          >
            <Phone className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>

        {/* 3-Step Cost Estimator */}
        <CostEstimator />

        {/* Tabular Starting Rate Card */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#9A4D06]">
                STANDARD LABOUR GUIDE
              </span>
              <h2 className="font-display text-2xl font-bold text-[#07111E]">
                Starting Rate Card (Salem City)
              </h2>
            </div>
            <Link
              href="/warranty-terms"
              className="text-xs font-semibold text-[#07111E] hover:text-[#9A4D06]"
            >
              Read Warranty &amp; Material Terms →
            </Link>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block bg-white border border-[#DCDAD3] rounded-[2px] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#07111E] text-white text-[11px] font-mono-tech uppercase tracking-wider">
                  <th className="py-3.5 px-4">Code</th>
                  <th className="py-3.5 px-4">Service</th>
                  <th className="py-3.5 px-4">Typical Scope</th>
                  <th className="py-3.5 px-4">Starting Rate</th>
                  <th className="py-3.5 px-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {STARTING_RATE_CARD.map((row) => (
                  <tr key={row.code} className="hover:bg-[#F4F3EF]/60 mechanical-transition">
                    <td className="py-3.5 px-4 font-mono-tech text-xs text-[#9A4D06] font-bold">
                      {row.code}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#0B1320]">{row.service}</td>
                    <td className="py-3.5 px-4 text-[#475569]">{row.scope}</td>
                    <td className="py-3.5 px-4 font-mono-tech font-bold text-[#07111E]">
                      {row.startingRate}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#475569]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden border border-[#DCDAD3] bg-white divide-y divide-[#DCDAD3] rounded-[2px]">
            {STARTING_RATE_CARD.map((row) => (
              <div key={row.code} className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs text-[#9A4D06] font-bold">
                    ITEM {row.code}
                  </span>
                  <span className="font-mono-tech text-base font-bold text-[#07111E]">
                    {row.startingRate}
                  </span>
                </div>
                <h3 className="font-display font-bold text-sm text-[#0B1320]">{row.service}</h3>
                <p className="text-xs text-[#475569]">{row.scope}</p>
                <p className="text-[11px] text-[#475569] pt-1 border-t border-[#E2E8F0]">
                  {row.notes}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
