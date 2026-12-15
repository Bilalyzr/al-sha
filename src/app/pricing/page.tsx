import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/config/business";
import { PRICING_FAQS, STARTING_RATE_CARD } from "@/content/pricing";
import { CostEstimator } from "@/components/interactive/CostEstimator";
import { ServiceAccordion } from "@/components/interactive/ServiceAccordion";

export const metadata: Metadata = {
  title: "Transparent Electrical Pricing & Cost Estimator in Salem",
  description: `Clear starting labour rates and 3-step electrical cost estimator for Salem homeowners. ${BUSINESS.inspectionPolicy.summary}`,
};

export default function PricingPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-display heading-section text-white">
            Pricing &amp; Cost Estimator
          </h1>
          <p className="text-slate-300 max-w-[60ch] text-base leading-relaxed">
            A standard ₹250 inspection charge applies for fault diagnosis visits and is 100% waived
            when you go ahead with the repair. You always get a clear labour estimate upfront, with
            zero hidden markups on branded parts.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16">
        <CostEstimator />

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-[#07111E]">
              Starting Labour Rates
            </h2>
            <Link
              href="/warranty-terms"
              className="text-sm font-medium text-[#07111E] hover:text-[#9A4D06]"
            >
              Read warranty terms →
            </Link>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block bg-white border border-[#DCDAD3] rounded-[4px] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#07111E] text-white text-xs font-medium">
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">What Is Included</th>
                  <th className="py-3.5 px-5">Starting Rate</th>
                  <th className="py-3.5 px-5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {STARTING_RATE_CARD.map((row) => (
                  <tr key={row.code} className="hover:bg-[#F4F3EF]/50 mechanical-transition">
                    <td className="py-3.5 px-5 font-semibold text-[#0B1320]">{row.service}</td>
                    <td className="py-3.5 px-5 text-[#475569]">{row.scope}</td>
                    <td className="py-3.5 px-5 font-mono-tech font-bold text-[#07111E]">
                      {row.startingRate}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-[#475569]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden border border-[#DCDAD3] bg-white divide-y divide-[#DCDAD3] rounded-[4px]">
            {STARTING_RATE_CARD.map((row) => (
              <div key={row.code} className="p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display font-bold text-sm text-[#0B1320]">{row.service}</h3>
                  <span className="font-mono-tech text-sm font-bold text-[#07111E] shrink-0">
                    {row.startingRate}
                  </span>
                </div>
                <p className="text-xs text-[#475569]">{row.scope}</p>
                <p className="text-[11px] text-[#64748B]">{row.notes}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Practical Pricing FAQs */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#07111E]">
            Pricing Questions
          </h2>
          <ServiceAccordion items={PRICING_FAQS} />
        </div>
      </section>
    </div>
  );
}
