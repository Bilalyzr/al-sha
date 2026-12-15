import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDES } from "@/content/guides";
import { BUSINESS } from "@/config/business";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "Salem Homeowner Electrical Safety Guides",
  description: `Practical wiring, RCCB tripping, wire gauge, and EV charger installation guides for Salem homeowners by ${BUSINESS.name}.`,
};

export default function GuidesIndexPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-display heading-section text-white">Safety Guides</h1>
          <p className="text-slate-300 max-w-[50ch] text-base leading-relaxed">
            Practical electrical advice for Salem homeowners.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group bg-white border border-[#DCDAD3] hover:border-[#07111E] hover:-translate-y-0.5 rounded-[4px] p-6 lg:p-8 flex flex-col justify-between gap-6 mechanical-transition"
              >
              <div className="space-y-3">
                <span className="text-xs font-medium text-[#9A4D06]">{guide.readTime}</span>
                <h2 className="font-display text-lg font-bold text-[#07111E] leading-snug">
                  {guide.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">{guide.summary}</p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07111E]">
                <span>Read guide</span>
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
