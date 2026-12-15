"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface ServiceAccordionProps {
  items: FaqItem[];
}

export function ServiceAccordion({ items }: ServiceAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border border-[#DCDAD3] bg-white rounded-[2px] divide-y divide-[#DCDAD3]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F4F3EF]/60 mechanical-transition focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#07111E]"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono-tech text-xs text-[#9A4D06] shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-display font-bold text-sm sm:text-base text-[#0B1320]">
                  {item.question}
                </span>
              </div>
              <Plus
                className={`w-4 h-4 text-[#07111E] shrink-0 mechanical-transition ${
                  isOpen ? "rotate-45 text-[#9A4D06]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-3 pl-11 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0] bg-[#F4F3EF]/40">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
