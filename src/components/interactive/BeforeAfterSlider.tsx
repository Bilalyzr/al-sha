"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle2, GripVertical } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface BeforeAfterSliderProps {
  beforeLabel: string;
  afterLabel: string;
  beforeNotes: string[];
  afterNotes: string[];
  beforeImageSrc?: string;
  afterImageSrc?: string;
  variant?: "db-upgrade" | "house-wiring" | "ev-inverter" | "commercial";
}

export function BeforeAfterSlider({
  beforeLabel,
  afterLabel,
  beforeNotes,
  afterNotes,
  beforeImageSrc = "/images/before-panel.png",
  afterImageSrc = "/images/after-panel.png",
  variant = "db-upgrade",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackedRef = useRef(false);

  const markInteracted = () => {
    if (!trackedRef.current) {
      trackedRef.current = true;
      trackEvent("portfolio_slider_interact", { variant });
    }
  };

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
    setPosition(Math.round(pct));
    markInteracted();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    }
  };

  return (
    <div className="p-2.5 bg-white border border-[#DCDAD3] rounded-[6px] shadow-[0_1px_2px_rgba(7,17,30,0.04)] space-y-3">
      {/* Interactive Real-Photo Comparison Canvas */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) {
            updateFromClientX(e.clientX);
          }
        }}
        role="slider"
        tabIndex={0}
        aria-label="Before and after electrical installation photo comparison"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={position}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-[4/3] rounded-[4px] overflow-hidden select-none cursor-ew-resize bg-[#0F1D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07111E]"
      >
        {/* AFTER LAYER (Full Background Photo) */}
        <div className="absolute inset-0">
          <Image
            src={afterImageSrc}
            alt={afterLabel}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover pointer-events-none"
          />
          <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#07111E]/85 backdrop-blur-sm text-white font-mono-tech text-[10px] tracking-[0.1em] uppercase rounded-[3px] flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
            AFTER
          </span>
        </div>

        {/* BEFORE LAYER (Clipped Foreground Photo) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeImageSrc}
            alt={beforeLabel}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover pointer-events-none"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#07111E]/85 backdrop-blur-sm text-white font-mono-tech text-[10px] tracking-[0.1em] uppercase rounded-[3px] flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
            BEFORE
          </span>
        </div>

        {/* Tactile Scrubber Handle */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-[#F2B705] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-10 rounded-[4px] bg-white border border-[#07111E] text-[#07111E] flex items-center justify-center shadow-sm">
            <GripVertical className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Quick Preset Bar + Split Readout */}
      <div className="px-1 flex items-center justify-between gap-2 text-[11px] font-mono-tech text-[#475569]">
        <span>DRAG OR TAP TO COMPARE</span>
        <div className="inline-flex border border-[#DCDAD3] rounded-[3px] divide-x divide-[#DCDAD3] overflow-hidden">
          <button
            type="button"
            onClick={() => {
              setPosition(95);
              markInteracted();
            }}
            className={`px-2 py-0.5 mechanical-transition ${
              position >= 85 ? "bg-[#07111E] text-white" : "bg-white text-[#475569] hover:text-[#07111E]"
            }`}
          >
            BEFORE
          </button>
          <button
            type="button"
            onClick={() => {
              setPosition(50);
              markInteracted();
            }}
            className={`px-2 py-0.5 mechanical-transition ${
              position > 15 && position < 85
                ? "bg-[#07111E] text-white"
                : "bg-white text-[#475569] hover:text-[#07111E]"
            }`}
          >
            50/50
          </button>
          <button
            type="button"
            onClick={() => {
              setPosition(5);
              markInteracted();
            }}
            className={`px-2 py-0.5 mechanical-transition ${
              position <= 15 ? "bg-[#07111E] text-white" : "bg-white text-[#475569] hover:text-[#07111E]"
            }`}
          >
            AFTER
          </button>
        </div>
      </div>

      {/* Untruncated 2-Column Audit Notes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] border-t border-[#E2E8F0] pt-3 px-1">
        <div className="pb-3 sm:pb-0 sm:pr-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase text-[#B91C1C] font-bold">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{beforeLabel}</span>
          </div>
          <ul className="space-y-1 text-xs text-[#475569]">
            {beforeNotes.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="font-mono-tech text-[#B91C1C] font-bold">!</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-3 sm:pt-0 sm:pl-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase text-[#15803D] font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{afterLabel}</span>
          </div>
          <ul className="space-y-1 text-xs text-[#0B1320]">
            {afterNotes.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="font-mono-tech text-[#15803D] font-bold">✓</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
