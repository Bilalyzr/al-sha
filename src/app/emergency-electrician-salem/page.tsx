import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  ShieldAlert,
  PowerOff,
  Droplets,
  Unplug,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { SALEM_AREAS } from "@/content/areas";

export const metadata: Metadata = {
  title: "Urgent Emergency Electrician in Salem (636005)",
  description: `MCB tripping, burning smell, or sudden power outage in Salem? Call ${BUSINESS.owner} directly at ${BUSINESS.phoneDisplay} for urgent electrical fault triage.`,
};

const TRIAGE_STEPS = [
  {
    step: "STEP 01",
    icon: PowerOff,
    title: "Switch Off Main Isolator / Affected MCB",
    detail:
      "If you smell burning plastic, hear sparking, or see smoke from a switchboard, turn off the main DP isolator or the specific room MCB immediately.",
  },
  {
    step: "STEP 02",
    icon: Droplets,
    title: "Avoid Wet Panels & Bare Metal Taps",
    detail:
      "Never touch a wet distribution board or metal plumbing if an RCCB has tripped during rain. Keep footwear on and stay clear until tested.",
  },
  {
    step: "STEP 03",
    icon: Unplug,
    title: "Unplug Heavy Loads (Geyser, AC, Motor)",
    detail:
      "Switch off and unplug water heaters, 1.5T ACs, and borewell starters before attempting to reset the RCCB once—if it trips again, leave it off.",
  },
];

const EMERGENCY_FAULTS = [
  "Repeated RCCB / ELCB tripping in rain or humid weather",
  "Burning smell or melted 16A AC, kitchen, or geyser sockets",
  "Sudden single-phase or 3-phase power outage inside home/shop",
  "Sparking main fuse carrier, burnt neutral link, or loose isolator",
  "Mild electric shock felt on bathroom taps, fridge, or washing machine",
];

export default function EmergencyPage() {
  const urgentWa = buildWhatsAppLink(
    "URGENT FAULT IN SALEM: My electrical panel/socket has a fault. Sending photo/location now."
  );

  return (
    <div className="bg-[#F4F3EF]">
      {/* Crisis Header */}
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#B91C1C] text-white text-[11px] font-mono-tech uppercase tracking-wider rounded-[2px]">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            <span>URGENT ELECTRICAL FAULT TRIAGE // SALEM – {BUSINESS.address.postalCode}</span>
          </div>

          <h1 className="font-display heading-hero text-white max-w-3xl">
            Emergency Electrician in Salem — Direct Line to {BUSINESS.owner}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Do not wait on call-center queues when a switchboard is overheating or your RCCB keeps
            tripping. Call directly or send a clear photo of your DB panel on WhatsApp.
          </p>

          {/* Zero-friction <15s Action CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <a
              href={BUSINESS.phoneHref}
              className="min-h-[58px] flex items-center justify-center gap-3 px-6 py-4 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] font-extrabold text-base rounded-[2px] mechanical-transition font-mono-tech"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>CALL {BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={urgentWa}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[58px] flex items-center justify-center gap-3 px-6 py-4 bg-[#0F1D2E] hover:bg-slate-800 border border-white/25 text-white font-semibold text-base rounded-[2px] mechanical-transition"
            >
              <MessageCircle className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
              <span>Send DB / Fault Photo on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3-Step Safety Triage + Rapid Dispatch */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <div className="bg-white border border-[#07111E] rounded-[2px] overflow-hidden">
          <div className="bg-[#FBF8EE] border-b border-[#DCDAD3] px-6 py-4 flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#B91C1C] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#07111E]">
              3-Step Homeowner Safety Triage (Before We Arrive)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCDAD3]">
            {TRIAGE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-tech text-[#9A4D06]">
                    <span>{item.step}</span>
                    <Icon className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B1320]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 space-y-4">
            <span className="font-mono-tech text-xs uppercase text-[#B91C1C] font-bold">
              DIAGNOSTIC SCOPE
            </span>
            <h2 className="font-display text-xl font-bold text-[#07111E]">
              Urgent Faults Handled
            </h2>
            <ul className="divide-y divide-[#E2E8F0] text-sm text-[#0B1320]">
              {EMERGENCY_FAULTS.map((fault) => (
                <li key={fault} className="py-2.5 flex items-start gap-2.5">
                  <span className="font-mono-tech text-[#B91C1C] font-bold">!</span>
                  <span>{fault}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 space-y-4">
            <span className="font-mono-tech text-xs uppercase text-[#9A4D06] font-bold">
              SALEM DISPATCH TIMES
            </span>
            <h2 className="font-display text-xl font-bold text-[#07111E]">
              Rapid Response from Salem – {BUSINESS.address.postalCode}
            </h2>
            <ul className="divide-y divide-[#E2E8F0] text-sm">
              {SALEM_AREAS.map((area) => (
                <li key={area.slug} className="py-2.5 flex items-center justify-between gap-2">
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="inline-flex items-center gap-2 font-medium text-[#0B1320] hover:text-[#9A4D06]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#9A4D06]" aria-hidden="true" />
                    <span>{area.name}</span>
                  </Link>
                  <span className="font-mono-tech text-xs text-[#475569]">{area.eta}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07111E] hover:text-[#9A4D06] pt-1"
            >
              <span>Or submit a fault photo online</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
