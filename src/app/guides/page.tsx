import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { GUIDES } from "@/content/guides";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  title: "Salem Homeowner Electrical Safety Guides",
  description: `Practical wiring, RCCB tripping, wire gauge, and EV charger installation guides for Salem homeowners by ${BUSINESS.name}.`,
};

export default function GuidesIndexPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
            HOMEOWNER FIELD GUIDES // SALEM
          </span>
          <h1 className="font-display heading-section text-white max-w-3xl">
            Electrical Safety &amp; Wiring Guides
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Clear technical advice written for Salem homeowners—no jargon, just practical safety
            standards.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#DCDAD3] border border-[#DCDAD3]">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="bg-white hover:bg-[#FBF8EE]/40 p-6 sm:p-7 flex flex-col justify-between gap-6 mechanical-transition"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono-tech pb-2 border-b border-[#E2E8F0]">
                  <span className="text-[#9A4D06] font-bold">{guide.tag}</span>
                  <span className="text-[#475569]">{guide.readTime}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#07111E] leading-snug">
                  {guide.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">{guide.summary}</p>
              </div>

              <Link
                href={`/guides/${guide.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07111E] hover:text-[#9A4D06] pt-4 border-t border-[#E2E8F0]"
              >
                <BookOpen className="w-4 h-4 text-[#9A4D06]" aria-hidden="true" />
                <span>Read Field Guide</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                  aria-hidden="true"
                />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
