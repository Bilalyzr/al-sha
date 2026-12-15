export interface GuideArticle {
  slug: string;
  tag: string;
  title: string;
  readTime: string;
  summary: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "why-rccb-keeps-tripping-in-rain",
    tag: "GUIDE 01 / SAFETY",
    title: "Why Your RCCB Keeps Tripping During Salem Rains (And What Not to Bypass)",
    readTime: "4 min read",
    summary:
      "Understand earth leakage vs. short circuits, why bypassing an RCCB is dangerous, and the 4 common moisture spots in Salem homes.",
    relatedServiceSlug: "electrical-repairs-troubleshooting",
    relatedServiceLabel: "Book RCCB Fault Tracing",
    sections: [
      {
        heading: "What a 30mA RCCB Actually Measures",
        body: "Unlike an MCB that only trips on overcurrent or short circuits, an RCCB (Residual Current Circuit Breaker) continuously compares current leaving on the phase wire with current returning on the neutral wire. If even 30 milliamps leaks to earth through damp walls, a faulty geyser, or a human body, it cuts power in milliseconds.",
      },
      {
        heading: "Top 4 Rainy-Season Leakage Culprits in Salem",
        body: "During northeast monsoon showers in Salem, outdoor moisture finds weak insulation points fast:",
        bullets: [
          "Uncovered gate lights, bell switches, or compound wall junction boxes",
          "Dampness inside terrace borewell/sump motor starter boxes",
          "Aging geyser heating elements with hairline insulation cracks",
          "Neutral and earth wires touching inside a wet concealed conduit",
        ],
      },
      {
        heading: "Never Bypass the RCCB",
        body: "A common shortcut by untrained workers is bypassing the RCCB so the power stays on. That leaves your family unprotected against fatal electric shock. Instead, isolate circuits one by one at the DB, unplug outdoor/wet-area appliances, and call a specialist to trace the exact leaking circuit.",
      },
    ],
  },
  {
    slug: "wire-gauge-mcb-sizing-for-ac-geyser",
    tag: "GUIDE 02 / WIRING SPECS",
    title: "Wire Gauge & MCB Sizing for 1.5 Ton ACs, Geysers & Kitchens in Tamil Nadu",
    readTime: "5 min read",
    summary:
      "A practical reference table for Salem homeowners choosing Polycab/Finolex FRLS copper gauges and MCB ratings.",
    relatedServiceSlug: "house-wiring-rewiring",
    relatedServiceLabel: "Explore House Wiring Specs",
    sections: [
      {
        heading: "Why Oversizing the MCB Without Upgrading Wire Is Hazardous",
        body: "Putting a 32A MCB on a thin 1.5 sq.mm wire means the wire will melt inside your wall before the MCB ever trips. The MCB rating must always protect the weakest wire in that circuit.",
      },
      {
        heading: "Standard Residential Circuit Sizing",
        body: "For safe, low-heat operation during peak Salem summer afternoons:",
        bullets: [
          "Lighting & Ceiling Fans: 1.5 sq.mm FRLS copper + 6A or 10A B/C-curve MCB",
          "General 6A / 16A Room Sockets: 2.5 sq.mm FRLS copper + 16A C-curve MCB",
          "1.5 Ton / 2.0 Ton Split AC or Storage Geyser: Dedicated 4.0 sq.mm FRLS copper + 20A/25A C-curve MCB + DP switch",
          "Main DB Incomer (Single-Phase): 6.0 sq.mm or 10.0 sq.mm copper depending on sanctioned TANGEDCO load",
        ],
      },
      {
        heading: "Always Verify Genuine FRLS Copper",
        body: "Counterfeit cables with thinner copper strands heat up rapidly under continuous AC load. Always verify sealed OEM packaging from Polycab or Finolex and demand green earthing continuity on every 3-pin power point.",
      },
    ],
  },
  {
    slug: "home-ev-charger-installation-checklist-tamil-nadu",
    tag: "GUIDE 03 / EV CHARGING",
    title: "Home EV Charger Installation Checklist for Salem Homeowners",
    readTime: "4 min read",
    summary:
      "Everything to check before mounting a 3.3kW or 7.4kW EV charger: earthing voltage, RCBO protection, cable gauge, and TANGEDCO load.",
    relatedServiceSlug: "ev-charger-installation",
    relatedServiceLabel: "Book EV Charger Site Check",
    sections: [
      {
        heading: "1. Check Neutral-to-Earth Voltage First",
        body: "Almost every EV charger brand (Tata, MG, Ather, Ola) runs an automatic earthing self-test before delivering power. If Neutral-to-Earth voltage exceeds 2–3V, the charger will blink red and refuse to start. Dedicated copper/chemical earthing solves this reliably.",
      },
      {
        heading: "2. Use a Continuous, Joint-Free Cable Run",
        body: "EV chargers pull high current continuously for 4 to 8 hours overnight. Never tap off an existing porch light or 16A socket:",
        bullets: [
          "3.3kW (15A–16A continuous): Minimum 4.0 sq.mm FRLS copper + 20A/25A RCBO",
          "7.4kW (32A continuous): Minimum 6.0 sq.mm FRLS copper (10.0 sq.mm if > 25m) + 40A Type-A RCBO",
          "Outdoor / Stilt Parking: IP65 weatherproof enclosure with industrial gland entry",
        ],
      },
      {
        heading: "3. Verify Your Sanctioned Load",
        body: "If you already run two ACs and a borewell motor on a single-phase TANGEDCO connection, adding a 7.4kW charger may require 3-phase supply or timed overnight charging to avoid main fuse blowouts.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
