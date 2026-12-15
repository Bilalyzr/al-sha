import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: `About ${BUSINESS.owner} & ${BUSINESS.name}`,
  description: `Meet ${BUSINESS.owner}, Lead Master Electrician & Founder of ${BUSINESS.name} in Salem (${BUSINESS.address.postalCode}). 15 years experience (Gulf-returned), safety testing, and 60-day written warranty.`,
};

const SITE_STANDARDS = [
  {
    icon: ShieldCheck,
    title: "Safety Testing on Every Job",
    detail:
      "We check earthing, socket polarity, and 30mA RCCB trip safety before handing back your power.",
  },
  {
    icon: Sparkles,
    title: "Material Transparency",
    detail:
      "We use genuine Polycab, Finolex, Havells, Schneider, and Legrand parts—or install sealed materials you purchase yourself.",
  },
  {
    icon: Clock,
    title: "Punctual & Direct",
    detail:
      "You coordinate directly with Althaf Ahmed from inspection to finish—no middlemen or unexpected rescheduling.",
  },
  {
    icon: CheckCircle2,
    title: "Clean & Respectful Work",
    detail:
      "We keep wall finishes neat, label every breaker inside your DB box, and clean up dust before leaving your home.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-display heading-section text-white">
            About {BUSINESS.name}
          </h1>
          <p className="text-slate-300 max-w-[58ch] text-base leading-relaxed">
            Led personally by {BUSINESS.owner} in {BUSINESS.address.shortDisplay}—bringing 15 years
            of hands-on electrical craftsmanship and Gulf-returned safety standards to Salem homes
            and businesses.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16">
        {/* Who We Are */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 p-2.5 bg-white border border-[#DCDAD3] rounded-[6px]">
              <div className="relative w-full aspect-[4/3] rounded-[4px] overflow-hidden bg-[#0F1D2E]">
                <Image
                  src="/images/about-tools-testing.png"
                  alt="Digital multimeter, clamp meter, VDE insulated screwdrivers, and copper cable coil"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#07111E]">
                Who We Are
              </h2>
              <div className="space-y-4 text-base text-[#334155] leading-relaxed max-w-[60ch]">
                <p>
                  {BUSINESS.name} was started with a straightforward goal: to give homeowners,
                  landlords, and shop owners in Salem direct access to careful, code-safe electrical
                  work without middlemen or shortcuts.
                </p>
                <p>
                  With 15 years of field experience—including years working to strict Gulf
                  electrical safety standards—{BUSINESS.owner} inspects, plans, and executes every
                  repair, distribution board upgrade, and house wiring project personally.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Our Standards on Every Site */}
        <Reveal delay={80}>
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#07111E]">
              Our Standards on Every Site
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SITE_STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 space-y-2.5"
                  >
                    <Icon className="w-5 h-5 text-[#9A4D06]" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-[#07111E]">{item.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Workmanship Promise */}
        <Reveal delay={100}>
          <div className="bg-[#07111E] blueprint-grid-navy text-white rounded-[4px] p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-[60ch]">
              <h2 className="font-display text-2xl font-bold">Our Workmanship Promise</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every completed wiring, DB upgrade, and repair job includes a{" "}
                {BUSINESS.warrantyPolicy.days}-day written workmanship warranty. If anything we
                installed needs attention, call {BUSINESS.owner} directly on{" "}
                <span className="font-mono-tech text-white">{BUSINESS.phoneDisplay}</span> and we
                will set it right at zero labour charge.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] text-sm font-bold rounded-[4px] font-mono-tech mechanical-transition"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                href="/warranty-terms"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-[#F2B705] text-white text-sm font-semibold rounded-[4px] mechanical-transition"
              >
                <span>Read Warranty Terms</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
