export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://alshaelectric.in";

export const BUSINESS = {
  name: "Al-Sha Electric Work",
  shortName: "AL-SHA",
  tagline: "ELECTRIC WORK",
  owner: "Althaf Ahmed",
  role: "Lead Master Electrician & Founder",
  experience: {
    years: 15,
    display: "15 Years Experience",
    background: "Gulf-Returned Master Electrician",
    shortLabel: "15 Yrs Exp · Gulf-Returned",
  },
  phoneDisplay: "+91 90033 10526",
  phoneHref: "tel:+919003310526",
  whatsappNumber: "919003310526",
  email: "alshaelectricworks@gmail.com",
  emailHref: "mailto:alshaelectricworks@gmail.com",
  address: {
    corridor: "Suramangalam / Meyyanur Corridor",
    locality: "Suramangalam",
    city: "Salem",
    state: "Tamil Nadu",
    postalCode: "636005",
    country: "IN",
    display: "Suramangalam / Meyyanur Corridor, Salem – 636005, Tamil Nadu",
    shortDisplay: "Salem – 636005, Tamil Nadu",
  },
  geo: {
    latitude: 11.6607,
    longitude: 78.103,
  },
  hours: {
    standard: "Mon–Sat, 8:00 AM – 8:00 PM",
    emergency: "Urgent fault support available",
  },
  inspectionPolicy: {
    feeInr: 250,
    feeDisplay: "₹250",
    summary: "₹250 inspection visit fee — 100% waived when you proceed with the repair or installation.",
  },
  warrantyPolicy: {
    days: 60,
    summary: "60-day written workmanship warranty on all completed wiring, DB, and repair jobs.",
  },
  preferredBrands: [
    "Polycab",
    "Finolex",
    "Havells",
    "Schneider Electric",
    "Legrand",
    "L&T Switchgear",
  ],
  primaryAreas: [
    { name: "Suramangalam", pin: "636005", slug: "suramangalam" },
    { name: "Meyyanur & Five Roads", pin: "636004 / 636005", slug: "meyyanur-five-roads" },
    { name: "Fairlands", pin: "636016", slug: "fairlands" },
    { name: "Alagapuram", pin: "636004", slug: "alagapuram" },
    { name: "Hasthampatti", pin: "636007", slug: "hasthampatti" },
    { name: "Shevapet & Arisipalayam", pin: "636002 / 636009", slug: "shevapet-arisipalayam" },
  ],
} as const;

export const SALEM_AREA_OPTIONS = [
  "Suramangalam (636005)",
  "Meyyanur & Five Roads",
  "Fairlands (636016)",
  "Alagapuram (636004)",
  "Hasthampatti (636007)",
  "Shevapet & Arisipalayam (636002 / 636009)",
  "Other Salem Area",
] as const;

export const SERVICE_TYPE_OPTIONS = [
  "Urgent Emergency Fault",
  "Electrical Repairs & Troubleshooting",
  "House Wiring & Rewiring",
  "DB & Panel Upgrades",
  "Inverter, UPS & Generator Wiring",
  "EV Charger Installation",
  "Lighting & Appliance Points",
  "Commercial Electrical & AMC",
] as const;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
