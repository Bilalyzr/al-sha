"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { ScrollProgress } from "./ScrollProgress";

const SERVICE_LINKS = [
  { code: "01", label: "Repairs & Troubleshooting", href: "/services/electrical-repairs-troubleshooting" },
  { code: "02", label: "House Wiring & Rewiring", href: "/services/house-wiring-rewiring" },
  { code: "03", label: "DB & Panel Upgrades", href: "/services/db-panel-upgrades" },
  { code: "04", label: "Inverter, UPS & Generator", href: "/services/inverter-ups-generator-wiring" },
  { code: "05", label: "EV Charger Installation", href: "/services/ev-charger-installation" },
  { code: "06", label: "Lighting & Appliance Points", href: "/services/lighting-appliance-points" },
  { code: "07", label: "Commercial Electrical & AMC", href: "/services/commercial-electrical-amc" },
];

const NAV_LINKS = [
  { label: "Our Work", href: "/projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[76px] bg-white border-b border-[#DCDAD3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-6">
        <BrandMark variant="light" />

        {/* Desktop Nav — Spacious 5-item bar */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`group relative inline-flex items-center gap-1.5 text-sm font-semibold py-2 mechanical-transition ${
                pathname.startsWith("/services")
                  ? "text-[#9A4D06]"
                  : "text-[#0B1320] hover:text-[#9A4D06]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 mechanical-transition ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#9A4D06] mechanical-transition ${
                  pathname.startsWith("/services")
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-[340px] z-50">
                <div className="bg-white border border-[#07111E] rounded-[2px] shadow-md overflow-hidden">
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center justify-between px-4 py-3 bg-[#07111E] text-white text-xs font-mono-tech tracking-wider uppercase hover:bg-[#0F1D2E] mechanical-transition"
                  >
                    <span>ALL 07 ELECTRICAL SERVICES</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
                  </Link>
                  <ul className="divide-y divide-[#E2E8F0]">
                    {SERVICE_LINKS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setServicesOpen(false)}
                            className={`flex items-center gap-3 px-4 py-2.5 text-sm mechanical-transition ${
                              active
                                ? "bg-[#F4F3EF] text-[#07111E] font-semibold"
                                : "text-[#475569] hover:bg-[#F4F3EF] hover:text-[#07111E]"
                            }`}
                          >
                            <span className="font-mono-tech text-[11px] text-[#9A4D06]">
                              {item.code}
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative text-sm font-semibold py-2 mechanical-transition ${
                  active ? "text-[#9A4D06]" : "text-[#0B1320] hover:text-[#9A4D06]"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#9A4D06] mechanical-transition ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <Link
            href="/emergency-electrician-salem"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider font-medium text-[#B91C1C] hover:text-[#07111E] mechanical-transition"
          >
            <span className="h-2 w-2 rounded-full bg-[#B91C1C] shrink-0" aria-hidden="true" />
            <span>Urgent Fault</span>
          </Link>

          <Link
            href="/contact#quote-form"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-[#07111E] text-white hover:bg-[#0F1D2E] rounded-[2px] mechanical-transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-3">
          <Link
            href="/emergency-electrician-salem"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono-tech uppercase text-[#B91C1C] border border-[#B91C1C]/30 bg-red-50/70 rounded-[2px]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
            <span>Fault</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="p-2 text-[#07111E] border border-[#DCDAD3] rounded-[2px] hover:border-[#07111E] mechanical-transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#07111E] shadow-md">
          <div className="px-4 py-4 space-y-4 max-h-[calc(100vh-112px)] overflow-y-auto">
            <div>
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-2 text-xs font-mono-tech uppercase tracking-wider text-[#9A4D06] border-b border-[#E2E8F0]"
              >
                <span>All 07 Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <div className="mt-2 grid grid-cols-1 divide-y divide-[#E2E8F0]">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 py-2 text-sm text-[#475569] hover:text-[#07111E]"
                  >
                    <span className="font-mono-tech text-xs text-[#9A4D06]">{item.code}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#DCDAD3] grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-semibold text-[#0B1320] bg-[#F4F3EF] rounded-[2px]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/guides"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-semibold text-[#0B1320] bg-[#F4F3EF] rounded-[2px] col-span-2"
              >
                Safety Guides
              </Link>
            </div>

            <Link
              href="/contact#quote-form"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-3 text-sm font-semibold bg-[#07111E] text-white rounded-[2px]"
            >
              Request Quote
            </Link>
          </div>
        </div>
      )}
      <ScrollProgress />
    </header>
  );
}
