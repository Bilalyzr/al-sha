"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";

function getContextWhatsAppMessage(pathname: string): string {
  if (pathname.includes("emergency")) {
    return "Urgent electrical fault in Salem. Need immediate assistance from Althaf Ahmed.";
  }
  if (pathname.includes("ev-charger")) {
    return "Hi Althaf, I need a home EV charger installation quote in Salem.";
  }
  if (pathname.includes("db-panel")) {
    return "Hi Althaf, I want to upgrade/fix my DB distribution board in Salem.";
  }
  if (pathname.includes("pricing")) {
    return "Hi Althaf, I checked your pricing page and want a quote for electrical work in Salem.";
  }
  return "Hi Althaf, I need electrical work in Salem. Please share availability.";
}

export function StickyMobileBar() {
  const pathname = usePathname();
  const waHref = buildWhatsAppLink(getContextWhatsAppMessage(pathname));

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-[#07111E]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className="grid grid-cols-3 divide-x divide-[#DCDAD3]">
        <a
          href={BUSINESS.phoneHref}
          className="min-h-[54px] flex items-center justify-center gap-1.5 bg-[#F2B705] active:bg-[#DDA604] text-[#07111E] font-bold text-xs px-2 mechanical-transition"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[54px] flex items-center justify-center gap-1.5 bg-[#07111E] active:bg-[#0F1D2E] text-white font-semibold text-xs px-2 mechanical-transition"
        >
          <MessageCircle className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/contact#quote-form"
          className="min-h-[54px] flex items-center justify-center gap-1.5 bg-white active:bg-[#F4F3EF] text-[#0B1320] font-semibold text-xs px-2 mechanical-transition"
        >
          <FileText className="w-4 h-4 text-[#9A4D06] shrink-0" aria-hidden="true" />
          <span>Free Quote</span>
        </Link>
      </div>
    </div>
  );
}
