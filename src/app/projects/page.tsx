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
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-display heading-section text-white">Our Work</h1>
          <p className="text-slate-300 max-w-[50ch] text-base leading-relaxed">
            Before-and-after electrical upgrades completed across Salem.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <ProjectsGallery />
      </section>
    </div>
  );
}
