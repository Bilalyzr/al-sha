import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  title: "Workmanship Warranty & Inspection Terms",
  description: `60-day written workmanship warranty, ₹250 inspection waiver policy, and genuine OEM material terms for ${BUSINESS.name} in Salem.`,
};

export default function WarrantyTermsPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="font-display heading-section text-white">
            Workmanship Warranty &amp; Inspection Terms
          </h1>
          <p className="text-slate-300 text-base">
            Clear, fair terms for every residential and commercial job in Salem.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 sm:p-8 space-y-6 text-base text-[#334155] leading-relaxed">
          <div className="bg-[#FBF8EE] border border-[#07111E] rounded-[4px] p-4 flex items-start gap-3 text-sm">
            <ShieldCheck className="w-5 h-5 text-[#9A4D06] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[#0B1320] font-medium">
              {BUSINESS.warrantyPolicy.summary} {BUSINESS.inspectionPolicy.summary}
            </p>
          </div>

          <div className="divide-y divide-[#E2E8F0] space-y-5">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                1. 60-Day Workmanship Warranty
              </h2>
              <p>
                All wiring connections, DB panel upgrades, MCB/RCCB installations, and fault
                repairs completed by {BUSINESS.name} carry a {BUSINESS.warrantyPolicy.days}-day
                workmanship warranty from the handover date. If any issue related to our work
                recurs within that period, we fix it at zero labour cost.
              </p>
            </section>

            <section className="space-y-2 pt-5">
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                2. Genuine Branded Materials
              </h2>
              <p>
                Cables, switches, and breakers from {BUSINESS.preferredBrands.join(", ")} are
                covered by their respective manufacturer warranties. We never install counterfeit
                or unbranded switches.
              </p>
            </section>

            <section className="space-y-2 pt-5">
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                3. What Is Not Covered
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>
                  Damage from external TANGEDCO high-voltage surges where surge protection (SPD) was
                  not installed
                </li>
                <li>
                  Rainwater damage to open outdoor fittings or tampering by third parties after
                  handover
                </li>
                <li>
                  Plugging in heavier appliances than the rated capacity agreed for that circuit
                </li>
              </ul>
            </section>

            <section className="space-y-2 pt-5">
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                4. ₹250 Inspection Fee Policy
              </h2>
              <p>
                If we visit your home or shop purely to diagnose a fault and you decide not to go
                ahead with the repair, a flat {BUSINESS.inspectionPolicy.feeDisplay} visit fee
                applies. When you proceed with the work, that fee is 100% waived.
              </p>
            </section>
          </div>

          <div className="pt-4 border-t border-[#DCDAD3]">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center px-5 py-3 bg-[#07111E] hover:bg-[#102033] text-white text-sm font-semibold rounded-[4px] mechanical-transition"
            >
              Book an Inspection
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
