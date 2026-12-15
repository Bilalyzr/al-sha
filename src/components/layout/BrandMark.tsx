import Link from "next/link";
import { BUSINESS } from "@/config/business";

interface BrandMarkProps {
  variant?: "light" | "dark";
}

export function BrandMark({ variant = "light" }: BrandMarkProps) {
  const isDarkSurface = variant === "dark";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-[2px]"
      aria-label={`${BUSINESS.name} — Home`}
    >
      {/* Architectural Breaker Emblem: AS schematic monogram */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="2"
          fill="#07111E"
          stroke={isDarkSurface ? "rgba(255,255,255,0.28)" : "#07111E"}
          strokeWidth="1.5"
        />
        {/* Breaker busbar corner ticks */}
        <path d="M4 8V4H8" stroke="#F2B705" strokeWidth="1.5" />
        <path d="M36 32V36H32" stroke="#F2B705" strokeWidth="1.5" />
        {/* Geometric A */}
        <path
          d="M9.5 27.5L15 12.5H18L21.5 22.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M11.8 22.2H18.4" stroke="#F2B705" strokeWidth="2.2" strokeLinecap="square" />
        {/* Geometric S */}
        <path
          d="M29.8 14H24.6C23.5 14 22.8 14.6 22.8 15.6V17.4C22.8 18.4 23.5 19 24.6 19H28.1C29.2 19 29.8 19.6 29.8 20.6V25.2C29.8 26.2 29.2 26.8 28.1 26.8H22.4"
          stroke="#F2B705"
          strokeWidth="2.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-extrabold tracking-[-0.03em] ${
            isDarkSurface ? "text-white" : "text-[#07111E]"
          }`}
        >
          {BUSINESS.shortName}
        </span>
        <span
          className={`font-mono-tech text-[10px] font-medium tracking-[0.24em] uppercase mt-1 ${
            isDarkSurface ? "text-[#F2B705]" : "text-[#9A4D06]"
          }`}
        >
          {BUSINESS.tagline}
        </span>
      </div>
    </Link>
  );
}
