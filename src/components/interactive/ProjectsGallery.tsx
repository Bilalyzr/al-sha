"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, MapPin, MessageCircle } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/content/projects";
import { buildWhatsAppLink } from "@/config/business";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";

export function ProjectsGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Hairline Filter Bar */}
      <div
        className="inline-flex flex-wrap border border-[#DCDAD3] bg-white rounded-[2px] divide-x divide-[#DCDAD3]"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2.5 text-xs font-mono-tech uppercase tracking-wider mechanical-transition ${
                active
                  ? "bg-[#07111E] text-[#F2B705] font-bold"
                  : "bg-white text-[#475569] hover:bg-[#F4F3EF] hover:text-[#0B1320]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Architectural Case-Study Cards */}
      <div className="space-y-10">
        {filtered.map((project) => {
          const waHref = buildWhatsAppLink(
            `Hi Althaf, I saw the "${project.title}" project on your website and want a similar setup in Salem.`
          );

          return (
            <article
              key={project.id}
              className="bg-white border border-[#DCDAD3] rounded-[2px] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeLabel={project.beforeLabel}
                  afterLabel={project.afterLabel}
                  beforeNotes={project.beforeNotes}
                  afterNotes={project.afterNotes}
                  beforeImageSrc="/images/before-panel.png"
                  afterImageSrc={
                    project.visualVariant === "house-wiring"
                      ? "/images/hero-detail-lighting.png"
                      : project.visualVariant === "commercial"
                        ? "/images/hero-electrical-craft.png"
                        : "/images/after-panel.png"
                  }
                  variant={project.visualVariant}
                />
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-2 pb-4 border-b border-[#DCDAD3]">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#9A4D06] font-medium">
                    {project.tag}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#07111E] tracking-tight">
                    {project.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569] font-mono-tech pt-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#9A4D06]" aria-hidden="true" />
                      {project.locality}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#9A4D06]" aria-hidden="true" />
                      {project.duration}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#475569] leading-relaxed">{project.scope}</p>

                {/* Engineering Spec Ledger */}
                <div className="border border-[#DCDAD3] divide-y divide-[#DCDAD3] text-xs">
                  <div className="p-3.5 bg-[#F4F3EF]">
                    <h3 className="font-mono-tech uppercase text-[#0B1320] font-bold mb-1.5">
                      Materials Installed
                    </h3>
                    <ul className="space-y-1 text-[#475569]">
                      {project.materialsUsed.map((mat) => (
                        <li key={mat}>• {mat}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 bg-white">
                    <h3 className="font-mono-tech uppercase text-[#15803D] font-bold mb-1.5">
                      Safety Tests Passed
                    </h3>
                    <ul className="space-y-1">
                      {project.safetyTestsPassed.map((test) => (
                        <li
                          key={test}
                          className="flex items-center gap-1.5 text-[#0B1320] font-mono-tech"
                        >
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

                <div className="flex flex-wrap gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#07111E] hover:bg-[#0F1D2E] text-white text-xs sm:text-sm font-semibold rounded-[2px] mechanical-transition"
                  >
                    <MessageCircle className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
                    <span>Request Similar Setup</span>
                  </a>
                  <Link
                    href="/contact#quote-form"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#DCDAD3] hover:border-[#07111E] text-[#0B1320] text-xs sm:text-sm font-semibold rounded-[2px] mechanical-transition"
                  >
                    <span>Book Inspection</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
