"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { GripVertical } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface BeforeAfterSliderProps {
  beforeLabel: string;
  afterLabel: string;
  beforeImageSrc?: string;
  afterImageSrc?: string;
  variant?: "db-upgrade" | "house-wiring" | "ev-inverter" | "commercial";
  showPresets?: boolean;
}

export function BeforeAfterSlider({
  beforeLabel,
  afterLabel,
  beforeImageSrc = "/images/before-panel.png",
  afterImageSrc = "/images/after-panel.png",
  variant = "db-upgrade",
  showPresets = false,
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
    <div className="p-2.5 bg-white border border-[#DCDAD3] rounded-[6px] space-y-2.5">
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
        {/* AFTER LAYER */}
        <div className="absolute inset-0">
          <Image
            src={afterImageSrc}
            alt={afterLabel}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover pointer-events-none"
          />
          <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#07111E]/85 backdrop-blur-sm text-white text-[11px] font-medium tracking-wide uppercase rounded-[3px]">
            After
          </span>
        </div>

        {/* BEFORE LAYER */}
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
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#07111E]/85 backdrop-blur-sm text-white text-[11px] font-medium tracking-wide uppercase rounded-[3px]">
            Before
          </span>
        </div>

        {/* Scrubber Handle */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-[#F2B705] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-10 rounded-[4px] bg-white border border-[#07111E] text-[#07111E] flex items-center justify-center">
            <GripVertical className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      {showPresets && (
        <div className="px-1 flex items-center justify-between gap-2 text-xs text-[#475569]">
          <span>Drag slider to compare</span>
          <div className="inline-flex border border-[#DCDAD3] rounded-[3px] divide-x divide-[#DCDAD3] overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setPosition(95);
                markInteracted();
              }}
              className={`px-2.5 py-1 text-[11px] font-medium mechanical-transition ${
                position >= 85 ? "bg-[#07111E] text-white" : "bg-white text-[#475569] hover:text-[#07111E]"
              }`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => {
                setPosition(50);
                markInteracted();
              }}
              className={`px-2.5 py-1 text-[11px] font-medium mechanical-transition ${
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
              className={`px-2.5 py-1 text-[11px] font-medium mechanical-transition ${
                position <= 15 ? "bg-[#07111E] text-white" : "bg-white text-[#475569] hover:text-[#07111E]"
              }`}
            >
              After
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
