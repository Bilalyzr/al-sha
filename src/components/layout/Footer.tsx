import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { BrandMark } from "./BrandMark";

const FOOTER_SERVICES = [
  { label: "Repairs & Troubleshooting", href: "/services/electrical-repairs-troubleshooting" },
  { label: "House Wiring & Rewiring", href: "/services/house-wiring-rewiring" },
  { label: "DB & Panel Upgrades", href: "/services/db-panel-upgrades" },
  { label: "Inverter, UPS & Generator", href: "/services/inverter-ups-generator-wiring" },
  { label: "EV Charger Installation", href: "/services/ev-charger-installation" },
  { label: "Lighting & Appliance Points", href: "/services/lighting-appliance-points" },
  { label: "Commercial Electrical & AMC", href: "/services/commercial-electrical-amc" },
];

export function Footer() {
  return (
    <footer className="bg-[#07111E] text-slate-300 border-t border-white/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: NAP */}
          <div className="space-y-4">
            <BrandMark variant="dark" />
            <p className="text-sm text-slate-400 leading-relaxed">
              Direct electrical services led by{" "}
              <span className="text-white font-medium">{BUSINESS.owner}</span> in Salem.
            </p>
            <ul className="space-y-2.5 text-sm pt-2">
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
                <span>{BUSINESS.hours.standard}</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <h2 className="font-display text-sm font-bold text-white mb-4">Services</h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#F2B705] mechanical-transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Salem Areas */}
          <div>
            <h2 className="font-display text-sm font-bold text-white mb-4">Salem Areas</h2>
            <ul className="space-y-2 text-sm">
              {BUSINESS.primaryAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="hover:text-[#F2B705] mechanical-transition"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources & Legal */}
          <div>
            <h2 className="font-display text-sm font-bold text-white mb-4">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/emergency-electrician-salem" className="text-[#F2B705] font-medium hover:underline">
                  Urgent Fault Triage
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#F2B705] mechanical-transition">
                  Pricing &amp; Estimator
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#F2B705] mechanical-transition">
                  Before &amp; After Projects
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-[#F2B705] mechanical-transition">
                  Safety Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F2B705] mechanical-transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/warranty-terms" className="hover:text-[#F2B705] mechanical-transition">
                  Warranty Terms
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#F2B705] mechanical-transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 pb-8 md:pb-0 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.address.shortDisplay}.
          </p>
          <p>{BUSINESS.hours.emergency}</p>
        </div>
      </div>
    </footer>
  );
}
