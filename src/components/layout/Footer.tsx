import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { BrandMark } from "./BrandMark";

const FOOTER_SERVICES = [
  { label: "01 / Repairs & Troubleshooting", href: "/services/electrical-repairs-troubleshooting" },
  { label: "02 / House Wiring & Rewiring", href: "/services/house-wiring-rewiring" },
  { label: "03 / DB & Panel Upgrades", href: "/services/db-panel-upgrades" },
  { label: "04 / Inverter, UPS & Generator", href: "/services/inverter-ups-generator-wiring" },
  { label: "05 / EV Charger Installation", href: "/services/ev-charger-installation" },
  { label: "06 / Lighting & Appliance Points", href: "/services/lighting-appliance-points" },
  { label: "07 / Commercial Electrical & AMC", href: "/services/commercial-electrical-amc" },
];

export function Footer() {
  return (
    <footer className="bg-[#07111E] text-slate-300 border-t border-white/12">
      {/* Top Architectural Callout Strip */}
      <div className="border-b border-white/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F2B705]">
              DIRECT SPECIALIST DISPATCH · SALEM – {BUSINESS.address.postalCode}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Need a Master Electrician in Salem Today?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] font-bold text-sm rounded-[2px] font-mono-tech mechanical-transition"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-[#F2B705] text-white text-sm font-semibold rounded-[2px] mechanical-transition"
            >
              <span>Book Inspection</span>
              <ArrowUpRight className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4-Column Hairline Directory */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: NAP & Identity */}
          <div className="space-y-5">
            <BrandMark variant="dark" />
            <p className="text-sm text-slate-400 leading-relaxed">
              Led personally by <span className="text-white font-medium">{BUSINESS.owner}</span>.
              Precision fault repair, 30mA RCCB panel dressing, house wiring &amp; EV charging
              across Salem city.
            </p>
            <ul className="space-y-2.5 text-sm border-t border-white/12 pt-4">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F2B705] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.address.display}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-mono-tech text-white hover:text-[#F2B705] mechanical-transition"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.emailHref}
                  className="hover:text-[#F2B705] mechanical-transition break-all"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F2B705] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {BUSINESS.hours.standard}
                  <br />
                  <span className="text-xs text-[#F2B705]">{BUSINESS.hours.emergency}</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Column 2: All 7 Services */}
          <div>
            <h3 className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#F2B705] mb-4">
              Core Services
            </h3>
            <ul className="divide-y divide-white/10 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2 hover:text-[#F2B705] hover:translate-x-0.5 mechanical-transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All 6 Salem Localities */}
          <div>
            <h3 className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#F2B705] mb-4">
              Salem Coverage
            </h3>
            <ul className="divide-y divide-white/10 text-sm">
              {BUSINESS.primaryAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="py-2 hover:text-[#F2B705] mechanical-transition flex items-center justify-between gap-2"
                  >
                    <span>{area.name}</span>
                    <span className="font-mono-tech text-xs text-slate-400">{area.pin}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Tools, Standards & Legal */}
          <div>
            <h3 className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#F2B705] mb-4">
              Standards &amp; Tools
            </h3>
            <ul className="divide-y divide-white/10 text-sm">
              <li>
                <Link
                  href="/emergency-electrician-salem"
                  className="block py-2 text-[#F2B705] font-semibold hover:underline"
                >
                  Urgent Fault Triage
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="block py-2 hover:text-[#F2B705] mechanical-transition">
                  Pricing &amp; Cost Estimator
                </Link>
              </li>
              <li>
                <Link href="/projects" className="block py-2 hover:text-[#F2B705] mechanical-transition">
                  Before / After Projects
                </Link>
              </li>
              <li>
                <Link href="/guides" className="block py-2 hover:text-[#F2B705] mechanical-transition">
                  Homeowner Safety Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="block py-2 hover:text-[#F2B705] mechanical-transition">
                  About {BUSINESS.owner}
                </Link>
              </li>
              <li>
                <Link
                  href="/warranty-terms"
                  className="block py-2 hover:text-[#F2B705] mechanical-transition"
                >
                  60-Day Workmanship Warranty
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="block py-2 hover:text-[#F2B705] mechanical-transition"
                >
                  Privacy Policy (DPDP)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Brand Nameplate */}
        <div className="mt-12 pt-6 pb-8 md:pb-0 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.address.shortDisplay}.
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
            OEM: {BUSINESS.preferredBrands.join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
