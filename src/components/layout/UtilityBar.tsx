import { Phone } from "lucide-react";
import { BUSINESS } from "@/config/business";

export function UtilityBar() {
  return (
    <div className="bg-[#07111E] text-slate-300 border-b border-white/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] font-mono-tech tracking-wide">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#15803D] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#15803D]" />
          </span>
          <span className="truncate uppercase text-slate-200">
            SALEM – {BUSINESS.address.postalCode} &amp; SURROUNDING AREAS
          </span>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <span className="hidden md:inline-block text-slate-400">
            {BUSINESS.hours.standard}
          </span>
          <span className="hidden md:inline-block text-white/20" aria-hidden="true">
            |
          </span>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-[#F2B705] hover:text-white mechanical-transition"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
