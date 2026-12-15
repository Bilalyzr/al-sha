"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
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
    <div className="space-y-10">
      <div
        className="flex flex-wrap gap-2"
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
              className={`px-4 py-2 text-xs font-semibold rounded-[4px] border mechanical-transition ${
                active
                  ? "bg-[#07111E] text-white border-[#07111E]"
                  : "bg-white text-[#475569] border-[#DCDAD3] hover:border-[#07111E]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="space-y-10">
        {filtered.map((project) => {
          const waHref = buildWhatsAppLink(
            `Hi Althaf, I saw "${project.title}" and want a similar setup in Salem.`
          );

          return (
            <article
              key={project.id}
              className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-6">
                <BeforeAfterSlider
                  beforeLabel={project.beforeLabel}
                  afterLabel={project.afterLabel}
                  beforeImageSrc="/images/before-panel.png"
                  afterImageSrc={
                    project.visualVariant === "house-wiring"
                      ? "/images/hero-detail-lighting.png"
                      : project.visualVariant === "commercial"
                        ? "/images/hero-electrical-craft.png"
                        : "/images/after-panel.png"
                  }
                  variant={project.visualVariant}
                  showPresets
                />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#07111E]">
                  {project.title}
                </h2>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#F4F3EF] border border-[#DCDAD3] rounded-[4px] text-xs font-medium text-[#07111E]">
                    {project.locality}
                  </span>
                  <span className="px-3 py-1 bg-[#F4F3EF] border border-[#DCDAD3] rounded-[4px] text-xs font-medium text-[#07111E]">
                    {project.gearUsed}
                  </span>
                  <span className="px-3 py-1 bg-[#F4F3EF] border border-[#DCDAD3] rounded-[4px] text-xs font-medium text-[#07111E]">
                    {project.duration}
                  </span>
                </div>

                <div className="space-y-3 text-sm text-[#334155] leading-relaxed">
                  <p>
                    <strong className="text-[#07111E]">The Problem:</strong> {project.problem}
                  </p>
                  <p>
                    <strong className="text-[#07111E]">What We Did:</strong> {project.action}
                  </p>
                  <p>
                    <strong className="text-[#15803D]">The Result:</strong> {project.result}
                  </p>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#07111E] hover:bg-[#102033] text-white text-sm font-semibold rounded-[4px] mechanical-transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
                  <span>Request Similar Work</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
