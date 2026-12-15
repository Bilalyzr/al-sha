import Image from "next/image";
import { BUSINESS } from "@/config/business";

export function HeroCraftFrame() {
  return (
    <div className="p-2.5 bg-white border border-[#DCDAD3] rounded-[6px] shadow-[0_1px_2px_rgba(7,17,30,0.04)]">
      {/* Gallery-Grade 4:3 Photo Container */}
      <div className="relative w-full aspect-[4/3] rounded-[4px] overflow-hidden bg-[#0F1D2E]">
        <Image
          src="/images/hero-electrical-craft.png"
          alt="Flush-mounted modular residential distribution board wired cleanly with DIN-rail MCB/RCCB switches and digital clamp meter"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover"
        />

        {/* Single Understated Top-Left Badge */}
        <div className="absolute top-3 left-3 bg-[#07111E]/85 backdrop-blur-sm text-white px-2.5 py-1 rounded-[3px] font-mono-tech text-[10px] tracking-[0.1em] uppercase flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#15803D] shrink-0" aria-hidden="true" />
          <span>IS-732 CODE STANDARD • SALEM</span>
        </div>
      </div>

      {/* Integrated Minimal Spec Bar */}
      <div className="pt-3 px-1 grid grid-cols-2 gap-4 items-center">
        <div>
          <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
            LEAD SPECIALIST
          </span>
          <span className="block text-[13px] font-semibold text-[#07111E] mt-0.5">
            {BUSINESS.owner}
          </span>
        </div>
        <div className="text-right">
          <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
            EVERY JOB TESTED
          </span>
          <span className="block text-[12px] font-medium text-[#07111E] mt-0.5">
            Polarity • Earthing • 30mA Trip
          </span>
        </div>
      </div>
    </div>
  );
}
