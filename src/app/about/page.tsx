import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Phone, CheckCircle2, Wrench, Award } from "lucide-react";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  title: `About ${BUSINESS.owner} & ${BUSINESS.name}`,
  description: `Meet ${BUSINESS.owner}, Lead Master Electrician & Founder of ${BUSINESS.name} in Salem (${BUSINESS.address.postalCode}). Direct accountability, calibrated testing gear, and 60-day written warranty.`,
};

const TESTING_STANDARDS = [
  "Calibrated digital clamp meter & True-RMS multimeter diagnostics",
  "Socket polarity & continuous earth-path verification",
  "30mA RCCB/ELCB trip-time validation before job handover",
  "Proper ferrule/lug crimping on 4.0 sq.mm & 6.0 sq.mm loads",
  "Zero-tape twisted-joint policy inside concealed junction boxes",
];

export default function AboutPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
            DIRECT ACCOUNTABILITY // SALEM – {BUSINESS.address.postalCode}
          </span>
          <h1 className="font-display heading-section text-white max-w-3xl">
            Led Personally by {BUSINESS.owner}
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Backed by {BUSINESS.experience.years} years of field experience (Gulf-returned master
            electrician), {BUSINESS.name} brings GCC/international panel dressing and safety testing
            discipline to Salem homes and businesses.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
        {/* Founder & Craftsmanship Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="p-2.5 bg-white border border-[#DCDAD3] rounded-[6px] shadow-[0_1px_2px_rgba(7,17,30,0.04)]">
              <div className="relative w-full aspect-[4/3] rounded-[4px] overflow-hidden bg-[#0F1D2E]">
                <Image
                  src="/images/hero-detail-lighting.png"
                  alt="Modern residential architectural lighting and matte modular switchboard installed cleanly"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#07111E]/85 backdrop-blur-sm text-white px-2.5 py-1 rounded-[3px] font-mono-tech text-[10px] tracking-[0.1em] uppercase flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
                  <span>ARCHITECTURAL FINISH • SALEM</span>
                </div>
              </div>
              <div className="pt-3 px-1 grid grid-cols-2 gap-4 items-center">
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    FOUNDER &amp; LEAD
                  </span>
                  <span className="block text-[13px] font-semibold text-[#07111E] mt-0.5">
                    {BUSINESS.owner}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    FIELD EXPERIENCE
                  </span>
                  <span className="block text-[12px] font-medium text-[#07111E] mt-0.5">
                    {BUSINESS.experience.shortLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCDAD3] rounded-[4px] p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#9A4D06]">
                NO AGGREGATORS // NO SUBCONTRACTORS
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#07111E] tracking-tight">
                Why Homeowners Call {BUSINESS.owner} Directly
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                When you book through a generic service app, you never know who arrives at your
                door or whether they will cut corners with undersized wire or bypassed safety
                breakers. At {BUSINESS.name}, {BUSINESS.owner} personally oversees every inspection,
                DB dressing, EV charger line, and fault diagnosis.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#DCDAD3] border border-[#DCDAD3]">
              <div className="p-4 bg-white space-y-1">
                <div className="font-mono-tech text-xs font-bold text-[#9A4D06]">
                  {BUSINESS.experience.years} YEARS EXP
                </div>
                <p className="text-xs text-[#475569]">{BUSINESS.experience.background}</p>
              </div>
              <div className="p-4 bg-[#F4F3EF] space-y-1">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-[#07111E]">
                  <Wrench className="w-4 h-4 text-[#9A4D06]" aria-hidden="true" />
                  <span>Home Base</span>
                </div>
                <p className="text-xs text-[#475569]">{BUSINESS.address.display}</p>
              </div>
              <div className="p-4 bg-[#FBF8EE] space-y-1">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-[#07111E]">
                  <Award className="w-4 h-4 text-[#9A4D06]" aria-hidden="true" />
                  <span>Written Warranty</span>
                </div>
                <p className="text-xs text-[#475569]">{BUSINESS.warrantyPolicy.summary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testing Gear & Safety Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 bg-white border border-[#DCDAD3] rounded-[4px] p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#15803D] font-mono-tech text-xs uppercase font-bold">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>TESTING GEAR &amp; HANDOVER PROTOCOL</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#07111E]">
                Measured Safety, Not Guesswork
              </h2>
            </div>

            <ul className="divide-y divide-[#E2E8F0]">
              {TESTING_STANDARDS.map((item) => (
                <li key={item} className="py-3 flex items-start gap-2.5 text-sm text-[#0B1320]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#07111E] hover:bg-[#0F1D2E] text-white text-sm font-medium rounded-[4px] font-mono-tech mechanical-transition"
              >
                <Phone className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                href="/warranty-terms"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#DCDAD3] hover:border-[#07111E] text-[#0B1320] text-sm font-semibold rounded-[4px] mechanical-transition"
              >
                <span>Read Warranty Terms</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-2.5 bg-white border border-[#DCDAD3] rounded-[6px] shadow-[0_1px_2px_rgba(7,17,30,0.04)]">
              <div className="relative w-full aspect-[4/3] rounded-[4px] overflow-hidden bg-[#0F1D2E]">
                <Image
                  src="/images/about-tools-testing.png"
                  alt="Digital multimeter, clamp meter, VDE insulated screwdrivers, wire stripper, and sealed copper electrical cable coil"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#07111E]/85 backdrop-blur-sm text-white px-2.5 py-1 rounded-[3px] font-mono-tech text-[10px] tracking-[0.1em] uppercase flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
                  <span>CALIBRATED DIAGNOSTICS</span>
                </div>
              </div>
              <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#07111E]">
                  True-RMS Testing &amp; VDE Insulated Gear
                </span>
                <span className="font-mono-tech text-[10px] text-[#64748B] uppercase">
                  FIELD KIT
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
