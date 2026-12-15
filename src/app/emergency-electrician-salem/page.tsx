import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, PowerOff, Droplets, Unplug, MapPin, AlertTriangle } from "lucide-react";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { SALEM_AREAS } from "@/content/areas";

export const metadata: Metadata = {
  title: "Urgent Emergency Electrician in Salem (636005)",
  description: `MCB tripping, burning smell, or sudden power outage in Salem? Call ${BUSINESS.owner} directly at ${BUSINESS.phoneDisplay} for urgent electrical fault triage.`,
};

const TRIAGE_STEPS = [
  {
    icon: PowerOff,
    title: "1. Turn Off the Main Switch",
    detail:
      "If you smell burning plastic, hear buzzing, or see sparks from a socket, switch off the main isolator or room MCB right away.",
  },
  {
    icon: Droplets,
    title: "2. Stay Clear of Wet Panels",
    detail:
      "Never touch a damp distribution board or metal bathroom tap if the safety switch keeps tripping during rain. Wear dry rubber footwear.",
  },
  {
    icon: Unplug,
    title: "3. Unplug Heavy Appliances",
    detail:
      "Switch off and unplug water heaters, ACs, and borewell pumps before resetting the breaker—if it trips again, leave it off and call us.",
  },
];

const URGENT_PROBLEMS = [
  "Main breaker (MCB) or RCCB safety switch tripping again and again",
  "Burning smell, smoke, or melted 16A AC, kitchen, or geyser sockets",
  "Sudden power loss in half the house or one phase out in your shop",
  "Sparking main fuse carrier or overheating isolator switch",
  "Inverter failing to switch on or beeping during a power cut",
  "Rainwater-affected outdoor gate lights or motor starter boxes",
];

export default function EmergencyPage() {
  const urgentWa = buildWhatsAppLink(
    "URGENT FAULT IN SALEM: My electrical panel/socket has a fault. Sending photo now."
  );

  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-medium uppercase tracking-wider text-[#F2B705]">
            Urgent Fault Support • Salem – {BUSINESS.address.postalCode}
          </p>
          <h1 className="font-display heading-section text-white">
            Urgent Electrical Help Across Salem
          </h1>
          <p className="text-base text-slate-300 max-w-[58ch] leading-relaxed">
            When a switchboard overheats or your power trips unexpectedly, you should not have to
            wait on call centers. Call {BUSINESS.owner} directly or send a photo on WhatsApp so we
            can guide you safely and reach you fast.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <a
              href={BUSINESS.phoneHref}
              className="min-h-[56px] flex items-center justify-center gap-2.5 px-6 py-4 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] font-bold text-base rounded-[4px] font-mono-tech mechanical-transition"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={urgentWa}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[56px] flex items-center justify-center gap-2.5 px-6 py-4 bg-[#0F1D2E] hover:bg-slate-800 border border-white/25 text-white font-semibold text-base rounded-[4px] mechanical-transition"
            >
              <MessageCircle className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
              <span>Send Photo on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-12">
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#07111E]">
            What to Do Right Now
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRIAGE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 space-y-2.5"
                >
                  <Icon className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-[#07111E]">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#07111E]">
              Urgent Problems We Fix Quickly
            </h2>
            <ul className="space-y-3 text-sm text-[#0F172A]">
              {URGENT_PROBLEMS.map((fault) => (
                <li key={fault} className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{fault}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#07111E]">
              Salem Dispatch Zones
            </h2>
            <ul className="divide-y divide-[#E2E8F0] text-sm">
              {SALEM_AREAS.map((area) => (
                <li key={area.slug} className="py-3 flex items-center justify-between gap-2">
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
          </div>
        </div>
      </section>
    </div>
  );
}
