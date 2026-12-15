"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, SlidersHorizontal } from "lucide-react";
import {
  ESTIMATOR_CONFIG,
  type EstimatorCategory,
  type PropertyType,
} from "@/content/pricing";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { trackEvent } from "@/lib/analytics";

const PROPERTY_TYPES: PropertyType[] = [
  "Apartment / Flat",
  "Independent Home",
  "Shop / Commercial",
];

const CATEGORIES = Object.keys(ESTIMATOR_CONFIG) as EstimatorCategory[];

function getPropertyMultiplier(property: PropertyType): number {
  if (property === "Shop / Commercial") return 1.15;
  if (property === "Independent Home") return 1.05;
  return 1.0;
}

export function CostEstimator() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [propertyType, setPropertyType] = useState<PropertyType>("Independent Home");
  const [category, setCategory] = useState<EstimatorCategory>("DB & Panel Upgrade");
  const [scopeId, setScopeId] = useState<string>(ESTIMATOR_CONFIG["DB & Panel Upgrade"][0].id);

  const scopeOptions = ESTIMATOR_CONFIG[category];
  const selectedScope =
    scopeOptions.find((item) => item.id === scopeId) ?? scopeOptions[0];

  const mult = getPropertyMultiplier(propertyType);
  const minEstimate = Math.round((selectedScope.minInr * mult) / 50) * 50;
  const maxEstimate = Math.round((selectedScope.maxInr * mult) / 50) * 50;

  const waSummary = buildWhatsAppLink(
    `Hi Althaf, I used the Cost Estimator on Al-Sha Electric Work:\n• Property: ${propertyType}\n• Category: ${category}\n• Scope: ${selectedScope.label}\n• Est. Labour Range: ₹${minEstimate.toLocaleString("en-IN")} – ₹${maxEstimate.toLocaleString("en-IN")}\nPlease share availability for a Salem site visit.`
  );

  const handleSelectScope = (id: string) => {
    setScopeId(id);
    setStep(3);
    trackEvent("estimator_complete", {
      propertyType,
      category,
      scopeId: id,
    });
  };

  return (
    <div className="bg-white border border-[#07111E] rounded-[2px] overflow-hidden">
      {/* Precision Configurator Header */}
      <div className="bg-[#07111E] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/12">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight">
              Salem Electrical Labour Configurator
            </h2>
            <p className="text-xs text-slate-300">
              Select property, category &amp; scope for an immediate INR range
            </p>
          </div>
        </div>
        <div className="font-mono-tech text-xs px-3 py-1 bg-[#0F1D2E] border border-white/15 text-[#F2B705] rounded-[2px] self-start sm:self-auto">
          STEP 0{step} / 03
        </div>
      </div>

      {/* Segmented Step Bar */}
      <div className="grid grid-cols-3 border-b border-[#DCDAD3] bg-[#F4F3EF] text-[11px] font-mono-tech divide-x divide-[#DCDAD3]">
        {[
          { num: 1, label: "01 // PROPERTY" },
          { num: 2, label: "02 // WORK SCOPE" },
          { num: 3, label: "03 // ESTIMATE" },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => {
              if (item.num <= step) setStep(item.num as 1 | 2 | 3);
            }}
            disabled={item.num > step}
            className={`px-3 py-3 text-center border-b-2 mechanical-transition ${
              step === item.num
                ? "border-[#F2B705] text-[#07111E] font-bold bg-white"
                : step > item.num
                  ? "border-[#15803D] text-[#15803D] hover:bg-white/60 cursor-pointer"
                  : "border-transparent text-[#475569] opacity-60 cursor-not-allowed"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-5">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1320]">
              Select your property type in Salem
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PROPERTY_TYPES.map((prop, idx) => {
                const selected = propertyType === prop;
                return (
                  <button
                    key={prop}
                    type="button"
                    onClick={() => {
                      setPropertyType(prop);
                      setStep(2);
                    }}
                    className={`p-5 text-left border rounded-[2px] mechanical-transition flex flex-col justify-between gap-4 ${
                      selected
                        ? "border-[#07111E] border-t-2 border-t-[#F2B705] bg-[#FBF8EE]"
                        : "border-[#DCDAD3] hover:border-[#07111E] bg-white"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <span className="font-mono-tech text-[11px] text-[#9A4D06]">
                        0{idx + 1} {"//"} TYPE
                      </span>
                      <span className="block font-display font-bold text-base text-[#0B1320]">
                        {prop}
                      </span>
                      <span className="block text-xs text-[#475569]">
                        {prop === "Apartment / Flat"
                          ? "Single-phase SPN or society sub-DB"
                          : prop === "Independent Home"
                            ? "1-phase or 3-phase TPN residence"
                            : "Showroom, clinic, office, or workshop"}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono-tech text-[#07111E]">
                      <span>Select</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1320]">
                Choose category &amp; specific job scope
              </h3>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase text-[#475569] hover:text-[#07111E]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setScopeId(ESTIMATOR_CONFIG[cat][0].id);
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-[2px] border mechanical-transition ${
                    category === cat
                      ? "bg-[#07111E] text-white border-[#07111E]"
                      : "bg-white text-[#475569] border-[#DCDAD3] hover:border-[#07111E]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#DCDAD3] border border-[#DCDAD3]">
              {scopeOptions.map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectScope(opt.id)}
                  className="p-5 text-left bg-white hover:bg-[#F4F3EF] mechanical-transition flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono-tech text-[11px] text-[#9A4D06]">
                      OPT 0{idx + 1}
                    </span>
                    <span className="block font-display font-bold text-sm sm:text-base text-[#0B1320]">
                      {opt.label}
                    </span>
                    <span className="block text-xs text-[#475569] leading-relaxed">
                      {opt.description}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#07111E] font-medium">
                    <span>Duration: {opt.duration}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#9A4D06] group-hover:translate-x-1 mechanical-transition"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCDAD3]">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#15803D] font-bold">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>ESTIMATE SPECIFICATION READY</span>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase text-[#475569] hover:text-[#07111E]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Modify Scope</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 border border-[#DCDAD3] divide-y md:divide-y-0 md:divide-x divide-[#DCDAD3]">
              <div className="md:col-span-7 p-5 sm:p-6 bg-[#F4F3EF] space-y-2.5">
                <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#9A4D06]">
                  {propertyType} {"//"} {category}
                </p>
                <h4 className="font-display text-xl font-bold text-[#07111E]">
                  {selectedScope.label}
                </h4>
                <p className="text-sm text-[#475569]">{selectedScope.description}</p>
                <p className="text-xs font-mono-tech text-[#0B1320] pt-1">
                  ESTIMATED TIME: {selectedScope.duration}
                </p>
              </div>

              <div className="md:col-span-5 p-5 sm:p-6 bg-[#07111E] text-white space-y-2.5 flex flex-col justify-center">
                <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#F2B705]">
                  ESTIMATED LABOUR RANGE
                </span>
                <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-white">
                  ₹{minEstimate.toLocaleString("en-IN")} – ₹
                  {maxEstimate.toLocaleString("en-IN")}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  OEM parts billed at actuals. {BUSINESS.inspectionPolicy.feeDisplay} visit fee
                  100% waived on approval.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={waSummary}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] text-sm font-bold rounded-[2px] mechanical-transition"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Estimate on WhatsApp</span>
              </a>
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#07111E] hover:bg-[#0F1D2E] text-white text-sm font-semibold rounded-[2px] mechanical-transition"
              >
                <span>Lock In Site Visit</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
