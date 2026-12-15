import type { Metadata } from "next";
import { BUSINESS } from "@/config/business";
import { ProjectsGallery } from "@/components/interactive/ProjectsGallery";

export const metadata: Metadata = {
  title: "Electrical Work Portfolio & Before/After Projects in Salem",
  description: `Inspect real electrical engineering case studies across Salem by ${BUSINESS.name}: 3-phase DB upgrades, 7.4kW EV chargers, full home rewiring, and commercial MCCB panels.`,
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2B705]">
            VERIFIED WORKMANSHIP // SALEM – {BUSINESS.address.postalCode}
          </span>
          <h1 className="font-display heading-section text-white max-w-3xl">
            Before &amp; After Electrical Case Studies
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Drag each interactive slider to inspect hazardous legacy panels upgraded into clean,
            labeled, safety-tested distribution boards across Salem.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <ProjectsGallery />
      </section>
    </div>
  );
}
