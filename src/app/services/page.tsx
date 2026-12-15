import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { SERVICES } from "@/content/services";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "Electrical Services in Salem",
  description: `Complete residential and commercial electrical services in Salem by ${BUSINESS.name}: fault repair, house wiring, DB upgrades, EV chargers, inverter setup, and AMC.`,
};

export default function ServicesIndexPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-display heading-section text-white">Electrical Services</h1>
          <p className="text-slate-300 max-w-[50ch] text-base leading-relaxed">
            Residential and commercial electrical work across Salem – {BUSINESS.address.postalCode}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white hover:border-[#07111E] hover:-translate-y-0.5 border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 flex flex-col justify-between gap-6 mechanical-transition"
              >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-medium text-[#9A4D06]">
                    {service.index}
                  </span>
                  <span className="font-mono-tech text-xs text-[#475569]">
                    From {service.startingRate}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#07111E]">
                  {service.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">{service.cardLine}</p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07111E]">
                <span>View details</span>
                <ArrowRight
                  className="w-4 h-4 text-[#9A4D06] group-hover:translate-x-1 mechanical-transition"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
