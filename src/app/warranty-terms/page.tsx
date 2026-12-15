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
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-2">
          <span className="font-mono-tech text-xs text-[#F2B705] uppercase tracking-wider">
            SERVICE STANDARDS // SALEM
          </span>
          <h1 className="font-display heading-section text-white">
            Workmanship Warranty &amp; Inspection Terms
          </h1>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 sm:p-8 space-y-6 text-sm text-[#475569] leading-relaxed">
          <div className="bg-[#FBF8EE] border border-[#07111E] rounded-[2px] p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#9A4D06] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[#0B1320] font-medium">
              {BUSINESS.warrantyPolicy.summary} {BUSINESS.inspectionPolicy.summary}
            </p>
          </div>

          <div className="divide-y divide-[#E2E8F0] space-y-5">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                1. 60-Day Workmanship Coverage
              </h2>
              <p>
                All wiring terminations, DB panel dressing, MCB/RCCB installations, and fault
                repairs performed by {BUSINESS.name} carry a {BUSINESS.warrantyPolicy.days}-day
                workmanship warranty from the date of handover. Any recurrence of the same
                termination or installation fault is rectified at zero labour cost.
              </p>
            </section>

            <section className="space-y-2 pt-5">
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                2. Genuine OEM Materials &amp; Manufacturer Warranty
              </h2>
              <p>
                Switchgear, cables, and modular accessories from{" "}
                {BUSINESS.preferredBrands.join(", ")} are covered under their respective
                manufacturer warranties. We do not install counterfeit or unbranded breakers.
              </p>
            </section>

            <section className="space-y-2 pt-5">
              <h2 className="font-display text-lg font-bold text-[#07111E]">3. Exclusions</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Damage caused by external TANGEDCO utility high-voltage surges where SPD was
                  declined
                </li>
                <li>
                  Water ingress into open outdoor fixtures or unauthorized tampering after handover
                </li>
                <li>
                  Overloading a circuit beyond the rated ampere capacity specified at handover
                </li>
              </ul>
            </section>

            <section className="space-y-2 pt-5">
              <h2 className="font-display text-lg font-bold text-[#07111E]">
                4. Inspection Visit Fee Policy
              </h2>
              <p>
                A standard {BUSINESS.inspectionPolicy.feeDisplay} diagnostic visit fee applies for
                on-site fault inspection in Salem city. This fee is{" "}
                <span className="font-semibold text-[#0B1320]">100% waived</span> when you proceed
                with the quoted repair or installation.
              </p>
            </section>
          </div>

          <div className="pt-4 border-t border-[#DCDAD3]">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center px-5 py-3 bg-[#07111E] hover:bg-[#0F1D2E] text-white font-semibold rounded-[2px] mechanical-transition"
            >
              Book an Inspection
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
