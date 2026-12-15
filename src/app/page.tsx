import Link from "next/link";
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Star,
  Calculator,
} from "lucide-react";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { SERVICES } from "@/content/services";
import { SALEM_AREAS } from "@/content/areas";
import { PROJECTS } from "@/content/projects";
import { REVIEWS } from "@/content/reviews";
import { QuoteForm } from "@/components/interactive/QuoteForm";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { HeroCraftFrame } from "@/components/sections/HeroCraftFrame";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildElectricianSchema } from "@/lib/schema";

const HERO_PILLARS = [
  {
    code: "01",
    title: "15 Yrs Exp · Gulf-Returned",
    detail: `${BUSINESS.owner} inspects & executes personally`,
  },
  {
    code: "02",
    title: "Upfront Written Scope",
    detail: "Zero aggregator markups or hidden charges",
  },
  {
    code: "03",
    title: "Genuine OEM Parts",
    detail: "Polycab, Finolex, Schneider, Legrand",
  },
  {
    code: "04",
    title: "Tested & Guaranteed",
    detail: "Calibrated safety checks + written warranty",
  },
];

const SAFETY_PROTOCOL = [
  {
    code: "TEST 01",
    spec: "POLARITY OK",
    title: "Phase / Neutral Polarity",
    detail: "Verify live Phase on right pin and Neutral on left pin across every 3-pin socket.",
  },
  {
    code: "TEST 02",
    spec: "N-E < 2.0V",
    title: "Earthing Continuity",
    detail: "Confirm continuous low-resistance green earth path for appliances and EV chargers.",
  },
  {
    code: "TEST 03",
    spec: "30mA TRIP < 30ms",
    title: "30mA RCCB Trip Test",
    detail: "Trigger and verify millisecond earth-leakage cut-off before final handover.",
  },
  {
    code: "TEST 04",
    spec: "TORQUE VERIFIED",
    title: "Terminal Lug Torque",
    detail: "Tighten MCB, copper busbar, and 16A/25A terminals to prevent hotspot arcing.",
  },
  {
    code: "TEST 05",
    spec: "LABELED SCHEDULE",
    title: "Circuit Directory",
    detail: "Affix laminated room-by-room circuit schedule inside every upgraded DB.",
  },
];

export default function HomePage() {
  const featuredProject = PROJECTS[0];
  const heroWaLink = buildWhatsAppLink(
    "Hi Althaf, I need electrical service in Salem. Sending details/photo here."
  );

  return (
    <>
      <JsonLd data={buildElectricianSchema()} />

      {/* 1. EDITORIAL SPLIT HERO (WARM ARCHITECTURAL STONE) */}
      <section className="relative bg-[#F4F3EF] border-b border-[#DCDAD3] overflow-hidden">
        {/* Ultra-subtle 1px architectural gridlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #0B1320 1px, transparent 1px), linear-gradient(to bottom, #0B1320 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-0 lg:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            {/* Left Column (7 cols): Editorial Authority & Clean CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-white border border-[#DCDAD3] rounded-[4px] text-[11px] font-mono-tech uppercase tracking-[0.12em] text-[#9A4D06]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#15803D] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#15803D]" />
                </span>
                <span>SALEM, TAMIL NADU • DIRECT MASTER ELECTRICIAN</span>
              </div>

              <h1
                className="font-display font-extrabold text-[#07111E] leading-[1.04] tracking-[-0.03em]"
                style={{ fontSize: "clamp(2.5rem, 4.5vw, 4rem)" }}
              >
                Electrical Craftsmanship Engineered for Safety.
              </h1>

              <p className="text-[17px] sm:text-[18px] leading-[1.6] text-[#475569] max-w-[54ch]">
                Direct execution by Gulf-returned master electrician{" "}
                <span className="font-semibold text-[#07111E]">{BUSINESS.owner}</span> (15 years
                experience)—upfront written scope, calibrated safety testing, and zero aggregator
                markups across Salem – {BUSINESS.address.postalCode}.
              </p>

              {/* Refined Action Row */}
              <div className="space-y-4 pt-1">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 h-12 px-6 bg-[#07111E] hover:bg-[#102033] text-white rounded-[4px] mechanical-transition"
                  >
                    <Phone className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                    <span className="font-mono-tech font-medium tracking-tight text-sm sm:text-[15px]">
                      Call {BUSINESS.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={heroWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 h-12 px-5 bg-white hover:bg-[#F9F8F5] border border-[#07111E] text-[#07111E] font-medium text-sm sm:text-[15px] rounded-[4px] mechanical-transition"
                  >
                    <MessageCircle className="w-4 h-4 text-[#9A4D06] shrink-0" aria-hidden="true" />
                    <span>WhatsApp Fault Photo</span>
                  </a>
                </div>

                {/* Tertiary Action Links */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#07111E]">
                  <Link
                    href="/pricing"
                    className="group inline-flex items-center gap-1.5 hover:text-[#B45309] hover:underline underline-offset-4 mechanical-transition"
                  >
                    <span>Estimate Project Cost</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 group-hover:translate-x-1 mechanical-transition"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href="#quote-section"
                    className="group inline-flex items-center gap-1.5 hover:text-[#B45309] hover:underline underline-offset-4 mechanical-transition"
                  >
                    <span>Request Written Quote ↓</span>
                  </a>
                </div>
              </div>

              {/* Compact Policy Micro-Line */}
              <p className="text-[13px] text-[#475569] pt-1">
                <span className="font-mono-tech font-medium text-[#07111E]">
                  {BUSINESS.inspectionPolicy.feeDisplay}
                </span>{" "}
                inspection fee waived on approved work{" "}
                <span className="mx-1.5 text-[#94A3B8]">•</span>{" "}
                <span className="font-mono-tech">{BUSINESS.hours.standard}</span>
              </p>
            </div>

            {/* Right Column (5 cols): Architectural Craftsmanship Showcase Frame */}
            <div className="lg:col-span-5">
              <HeroCraftFrame />
            </div>
          </div>
        </div>

        {/* Full-Width Hero Bottom Trust Ledger */}
        <div className="relative mt-12 lg:mt-16 border-t border-[#DCDAD3] bg-white/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#DCDAD3] border-x border-[#DCDAD3] lg:border-x-0">
              {HERO_PILLARS.map((pillar) => (
                <div key={pillar.code} className="p-4 sm:p-5 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-xs font-medium text-[#9A4D06]">
                      {pillar.code}
                    </span>
                    <span className="font-display text-sm font-bold text-[#07111E]">
                      {pillar.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EMERGENCY DISPATCH BAND (COMPACT MIDNIGHT NAVY) */}
      <section className="bg-[#07111E] text-white border-b border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#B91C1C] text-white font-mono-tech text-[11px] uppercase tracking-wider rounded-[2px]">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              URGENT FAULT SUPPORT
            </span>
            <p className="text-sm text-slate-200 font-medium">
              MCB / RCCB Tripping <span className="text-white/30 mx-1.5">•</span> Burning Smell{" "}
              <span className="text-white/30 mx-1.5">•</span> Sudden Phase Failure
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/emergency-electrician-salem"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-tech uppercase tracking-wider text-slate-200 border border-white/20 hover:border-[#F2B705] rounded-[2px] mechanical-transition"
            >
              <span>3-Step Safety Triage</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#F2B705]" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] rounded-[2px] font-mono-tech mechanical-transition"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. SERVICES ARCHITECTURAL INDEX (CRISP PAPER WHITE, 4/8 SPLIT) */}
      <section className="bg-white py-20 lg:py-28 border-b border-[#DCDAD3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left Editorial Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A4D06]">
                SERVICE SPECIFICATIONS
              </span>
              <h2 className="font-display heading-section text-[#0B1320]">
                07 Core Electrical Disciplines
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Every installation and fault trace adheres to Indian Standard (IS) copper gauge
                ratings, continuous green earthing, and calibrated load verification.
              </p>

              <div className="pt-2 space-y-3 border-t border-[#DCDAD3]">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07111E] hover:text-[#9A4D06] mechanical-transition"
                >
                  <span>Explore All Service Specs</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                    aria-hidden="true"
                  />
                </Link>
                <br />
                <Link
                  href="/pricing"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#07111E] mechanical-transition"
                >
                  <Calculator className="w-4 h-4 text-[#9A4D06]" aria-hidden="true" />
                  <span>Open 3-Step Cost Estimator</span>
                </Link>
              </div>
            </div>

            {/* Right 8 Columns: 1px-Divided Swiss Architectural Grid */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#DCDAD3] border border-[#DCDAD3]">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group bg-white hover:bg-[#F4F3EF] p-6 sm:p-7 flex flex-col justify-between gap-5 mechanical-transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-xs text-[#9A4D06] font-medium">
                          {service.index} {"//"}
                        </span>
                        <span className="font-mono-tech text-xs px-2 py-0.5 bg-[#F4F3EF] group-hover:bg-white border border-[#DCDAD3] text-[#0B1320] rounded-[2px]">
                          From {service.startingRate}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#0B1320] tracking-tight">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#475569] leading-relaxed">
                        {service.summary}
                      </p>

                      <ul className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
                        {service.specHighlights.slice(0, 2).map((spec) => (
                          <li key={spec} className="text-xs text-[#0B1320] flex items-start gap-2">
                            <span className="font-mono-tech text-[#15803D]">+</span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] text-xs font-semibold text-[#07111E]">
                      <span>View Technical Specs</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#9A4D06] group-hover:translate-x-1 mechanical-transition"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}

                {/* 8th Grid Cell: Interactive Cost Estimator Prompt */}
                <Link
                  href="/pricing"
                  className="group bg-[#07111E] hover:bg-[#0F1D2E] text-white p-6 sm:p-7 flex flex-col justify-between gap-6 mechanical-transition"
                >
                  <div className="space-y-3">
                    <span className="font-mono-tech text-xs text-[#F2B705] uppercase tracking-wider">
                      TRANSPARENT PRICING
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      Estimate Labour Costs Before You Book
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Calculate INR ranges for DB upgrades, house rewiring, inverter backup, and
                      EV chargers in 3 steps.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#F2B705]">
                    <span>Launch Cost Estimator</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CRAFTSMANSHIP BEFORE / AFTER SHOWCASE (WARM STONE) */}
      <section className="bg-[#F4F3EF] py-20 lg:py-28 border-b border-[#DCDAD3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A4D06]">
                WORKMANSHIP PROOF // {featuredProject.locality}
              </span>
              <h2 className="font-display heading-section text-[#0B1320]">
                {featuredProject.title}
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07111E] hover:text-[#9A4D06]"
            >
              <span>All Case Studies</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeLabel={featuredProject.beforeLabel}
                afterLabel={featuredProject.afterLabel}
                beforeNotes={featuredProject.beforeNotes}
                afterNotes={featuredProject.afterNotes}
                beforeImageSrc="/images/before-panel.png"
                afterImageSrc="/images/after-panel.png"
                variant={featuredProject.visualVariant}
              />
            </div>

            {/* Engineering Spec Ledger */}
            <div className="lg:col-span-5 bg-white border border-[#DCDAD3] rounded-[2px] overflow-hidden">
              <div className="bg-[#07111E] text-white px-5 py-3.5 flex items-center justify-between text-xs font-mono-tech">
                <span className="text-[#F2B705]">TECHNICAL JOB LEDGER</span>
                <span>{featuredProject.tag}</span>
              </div>

              <div className="divide-y divide-[#DCDAD3] text-sm">
                <div className="p-4 flex justify-between gap-4">
                  <span className="font-mono-tech text-xs text-[#475569]">LOCALITY</span>
                  <span className="font-semibold text-[#0B1320] text-right">
                    {featuredProject.locality}
                  </span>
                </div>
                <div className="p-4 flex justify-between gap-4">
                  <span className="font-mono-tech text-xs text-[#475569]">DURATION</span>
                  <span className="font-mono-tech font-bold text-[#0B1320]">
                    {featuredProject.duration}
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  <span className="font-mono-tech text-xs text-[#475569] block">
                    SWITCHGEAR &amp; MATERIALS
                  </span>
                  <ul className="text-xs text-[#0B1320] space-y-1">
                    {featuredProject.materialsUsed.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 space-y-1.5 bg-[#FBF8EE]">
                  <span className="font-mono-tech text-xs text-[#15803D] font-bold block">
                    SAFETY VERIFICATION PASSED
                  </span>
                  <ul className="text-xs font-mono-tech text-[#0B1320] space-y-1">
                    {featuredProject.safetyTestsPassed.map((test) => (
                      <li key={test} className="flex items-center gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#15803D] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-[#F4F3EF] border-t border-[#DCDAD3] flex flex-wrap gap-3">
                <Link
                  href="/services/db-panel-upgrades"
                  className="flex-1 text-center px-4 py-2.5 bg-[#07111E] hover:bg-[#0F1D2E] text-white text-xs font-semibold rounded-[2px] mechanical-transition"
                >
                  Request Similar DB Upgrade
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5-POINT CERTIFIED TESTING PROTOCOL & OEM STRIP (MIDNIGHT NAVY) */}
      <section className="bg-[#07111E] blueprint-grid-navy text-white py-20 lg:py-28 border-b border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>COMMISSIONING &amp; SAFETY CERTIFICATE</span>
              </div>
              <h2 className="font-display heading-section text-white">
                5-Point Verification Before Handover
              </h2>
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F2B705]"
            >
              <span>Inspect Testing Standards</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Panel Nameplate Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-white/15 border border-white/15">
            {SAFETY_PROTOCOL.map((step) => (
              <div
                key={step.code}
                className="bg-[#0F1D2E] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                    <span className="font-mono-tech text-xs font-bold text-[#F2B705]">
                      {step.code}
                    </span>
                    <span className="font-mono-tech text-[10px] text-emerald-300">
                      {step.spec}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white">{step.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{step.detail}</p>
                </div>

                <div className="font-mono-tech text-[10px] text-slate-400 uppercase tracking-wider">
                  PASS STANDARD // IS/IEC
                </div>
              </div>
            ))}
          </div>

          {/* Genuine OEM Brand Wordmarks with Hairline Dividers */}
          <div className="pt-8 border-t border-white/12 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
                ZERO-COUNTERFEIT OEM COMMITMENT
              </span>
              <span className="text-xs text-slate-400">
                Only original manufacturer switchgear &amp; FRLS copper installed
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-white/12 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
              {BUSINESS.preferredBrands.map((brand) => (
                <div
                  key={brand}
                  className="py-4 px-3 text-center font-mono-tech text-xs uppercase tracking-wider text-slate-200 bg-[#0F1D2E]/50"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SALEM LOCAL AUTHORITY & CLIENT REVIEWS (CRISP PAPER WHITE) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 6 Columns: Salem-636005 Coverage Directory */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A4D06]">
                  SALEM COVERAGE DIRECTORY
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1320] tracking-tight">
                  Local Dispatch Across Salem City
                </h2>
                <p className="text-sm text-[#475569]">
                  Select your neighborhood for localized electrical specs, typical fault notes, and
                  dispatch times from Suramangalam (636005).
                </p>
              </div>

              <div className="border border-[#DCDAD3] divide-y divide-[#DCDAD3] rounded-[2px]">
                {SALEM_AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/service-areas/${area.slug}`}
                    className="group flex items-center justify-between gap-4 p-4 hover:bg-[#F4F3EF] mechanical-transition"
                  >
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm sm:text-base text-[#0B1320] group-hover:text-[#9A4D06]">
                        {area.name}
                      </div>
                      <div className="text-xs text-[#475569] mt-0.5 truncate">
                        ETA: {area.eta}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono-tech text-xs px-2 py-0.5 bg-[#F4F3EF] group-hover:bg-white border border-[#DCDAD3] text-[#0B1320] rounded-[2px]">
                        {area.pin}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 text-[#475569] group-hover:text-[#07111E] group-hover:translate-x-1 mechanical-transition"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right 6 Columns: Editorial Client Reviews */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A4D06]">
                  CLIENT VERIFICATION
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1320] tracking-tight">
                  Homeowner &amp; Commercial Feedback
                </h2>
                <p className="text-sm text-[#475569]">
                  Direct accountability on every circuit, panel upgrade, and EV charger run.
                </p>
              </div>

              <div className="space-y-4">
                {REVIEWS.map((review) => (
                  <article
                    key={review.id}
                    className="bg-[#F4F3EF] border border-[#DCDAD3] rounded-[2px] p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1 text-[#9A4D06]"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="font-mono-tech text-[11px] px-2 py-0.5 bg-white border border-[#DCDAD3] text-[#0B1320] rounded-[2px]">
                        {review.serviceTag}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#0B1320] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>

                    <div className="pt-3 border-t border-[#DCDAD3] flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0B1320]">{review.author}</span>
                      <span className="font-mono-tech text-[#475569]">{review.locality}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DEDICATED QUOTE & CALLBACK SECTION (WARM ARCHITECTURAL STONE) */}
      <section
        id="quote-section"
        className="bg-[#F4F3EF] border-t border-[#DCDAD3] py-20 lg:py-24 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A4D06]">
                DIRECT ESTIMATE &amp; DISPATCH
              </span>
              <h2 className="font-display heading-section text-[#07111E]">
                Request a Written Scope or Site Visit
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Share your Salem locality, required work, and an optional photo of your switchboard
                or DB panel. {BUSINESS.owner} reviews every request personally.
              </p>

              <div className="border border-[#DCDAD3] bg-white divide-y divide-[#DCDAD3] rounded-[2px] text-sm">
                <div className="p-4 flex items-center justify-between gap-3">
                  <span className="text-[#475569]">Direct Mobile</span>
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-mono-tech font-medium text-[#07111E] hover:text-[#9A4D06]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <span className="text-[#475569]">Inspection Policy</span>
                  <span className="font-mono-tech text-xs font-medium text-[#15803D]">
                    {BUSINESS.inspectionPolicy.feeDisplay} WAIVED ON WORK
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <span className="text-[#475569]">Workmanship</span>
                  <span className="font-mono-tech text-xs font-medium text-[#07111E]">
                    {BUSINESS.warrantyPolicy.days}-DAY WARRANTY
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm
                mode="full"
                heading={`DIRECT CALLBACK — ${BUSINESS.owner.toUpperCase()}`}
                subheading="Roomy intake form with optional fault/DB photo upload (max 5 MB)."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
