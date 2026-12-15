export interface SalemArea {
  slug: string;
  name: string;
  pin: string;
  eta: string;
  headline: string;
  metaDescription: string;
  corridorContext: string;
  propertyProfile: string;
  commonElectricalIssues: string[];
  recommendedServices: string[];
  whatsappMessage: string;
}

export const SALEM_AREAS: SalemArea[] = [
  {
    slug: "suramangalam",
    name: "Suramangalam",
    pin: "636005",
    eta: "15–25 mins (Home Base)",
    headline: "Master Electrician in Suramangalam, Salem – 636005",
    metaDescription:
      "Direct master electrician in Suramangalam (636005), near Salem Junction. Fast fault repair, MCB/RCCB DB upgrades, house wiring & EV charger setup by Althaf Ahmed.",
    corridorContext:
      "Al-Sha Electric Work is anchored right on the Suramangalam / Meyyanur corridor in Salem – 636005. Because we operate locally near Salem Railway Junction and the Suramangalam residential layouts, urgent fault calls and scheduled site inspections reach your doorstep without cross-city delays.",
    propertyProfile:
      "Mix of 20–30 year old independent family homes, railway-quarter adjacent residences, newly built 2BHK/3BHK duplexes, and busy commercial storefronts along Junction Main Road.",
    commonElectricalIssues: [
      "Older independent houses still running on outdated porcelain fuse carriers without a 30mA RCCB",
      "Burnt 16A kitchen and geyser sockets from overloaded shared neutral lines",
      "Monsoon moisture tripping outdoor motor pump and gate light circuits",
      "New duplexes needing neat 3-phase TPN DB dressing and inverter backup integration",
    ],
    recommendedServices: [
      "electrical-repairs-troubleshooting",
      "db-panel-upgrades",
      "inverter-ups-generator-wiring",
    ],
    whatsappMessage:
      "Hi Althaf, I need an electrician in Suramangalam (636005). My requirement: ",
  },
  {
    slug: "meyyanur-five-roads",
    name: "Meyyanur & Five Roads",
    pin: "636004 / 636005",
    eta: "15–30 mins",
    headline: "Electrician in Meyyanur & Five Roads, Salem",
    metaDescription:
      "Reliable electrician in Meyyanur & Five Roads, Salem. Apartment DB upgrades, 3-phase balancing, AC/geyser points & commercial showroom maintenance.",
    corridorContext:
      "Meyyanur, Five Roads, and the Jawahar Mills belt form one of Salem's highest-density residential and commercial corridors. We provide fast-response troubleshooting for apartments, clinics, and retail showrooms across this belt.",
    propertyProfile:
      "Multi-storey apartment complexes, high-traffic commercial showrooms, diagnostic clinics, and modern residential flats around Five Roads.",
    commonElectricalIssues: [
      "Apartment sub-DBs experiencing voltage fluctuations and frequent MCB tripping when two ACs run simultaneously",
      "Commercial showrooms needing 3-phase load balancing across R, Y, and B phases",
      "False-ceiling LED profile and COB driver failures in retail and office interiors",
      "Parking-bay 16A EV scooter and car charging point installations with proper earthing",
    ],
    recommendedServices: [
      "db-panel-upgrades",
      "commercial-electrical-amc",
      "ev-charger-installation",
    ],
    whatsappMessage:
      "Hi Althaf, I need electrical service in Meyyanur / Five Roads, Salem. Requirement: ",
  },
  {
    slug: "fairlands",
    name: "Fairlands",
    pin: "636016",
    eta: "20–35 mins",
    headline: "Specialist Electrician in Fairlands, Salem – 636016",
    metaDescription:
      "Master electrician in Fairlands, Salem (636016). Home EV charger installation, 3-phase DB panel upgrades, concealed rewiring & inverter wiring.",
    corridorContext:
      "Fairlands (636016) features spacious independent bungalows, renovated villas, and boutique clinics that demand clean workmanship, concealed routing, and high-capacity 3-phase distribution.",
    propertyProfile:
      "Premium independent homes, renovated villas, multi-AC residences, and boutique healthcare/office spaces.",
    commonElectricalIssues: [
      "7.4kW and 3.3kW home EV charger installations requiring dedicated 6.0 sq.mm cable runs and < 2V earthing",
      "Outdated main panels struggling with 3–4 inverter ACs, modular kitchens, and pressure pumps",
      "Renovation rewiring with Legrand/Schneider modular plates and RCBO circuit protection",
      "Surge Protection Device (SPD) installation to safeguard smart TVs and HVAC boards",
    ],
    recommendedServices: [
      "ev-charger-installation",
      "db-panel-upgrades",
      "house-wiring-rewiring",
    ],
    whatsappMessage:
      "Hi Althaf, I need electrical work in Fairlands (636016), Salem. Requirement: ",
  },
  {
    slug: "alagapuram",
    name: "Alagapuram",
    pin: "636004",
    eta: "20–35 mins",
    headline: "Electrician in Alagapuram, Salem – 636004",
    metaDescription:
      "Trusted electrician in Alagapuram, Salem (636004). Inverter & UPS wiring, RCCB safety upgrades, AC points & fault troubleshooting by Al-Sha Electric Work.",
    corridorContext:
      "Alagapuram (636004) is a well-established residential neighborhood with active home renovations, second-floor additions, and dense family housing.",
    propertyProfile:
      "Established residential colonies, two-storey family homes, rental portions, and neighborhood clinics.",
    commonElectricalIssues: [
      "Inverter overload tripping caused by unsegregated kitchen or geyser lines",
      "Adding separate sub-meters and independent DBs for newly built upper-floor rental units",
      "Frequent RCCB tripping during Salem's northeast monsoon rains",
      "Upgrading 15A/16A legacy sockets to modern 20A/25A DP switches for split ACs",
    ],
    recommendedServices: [
      "inverter-ups-generator-wiring",
      "lighting-appliance-points",
      "electrical-repairs-troubleshooting",
    ],
    whatsappMessage:
      "Hi Althaf, I need an electrician in Alagapuram (636004), Salem. Requirement: ",
  },
  {
    slug: "hasthampatti",
    name: "Hasthampatti",
    pin: "636007",
    eta: "25–40 mins",
    headline: "Electrician in Hasthampatti, Salem – 636007",
    metaDescription:
      "Experienced electrician in Hasthampatti, Salem (636007). Safe old-home rewiring, earthing restoration, DB upgrades & urgent fault repair.",
    corridorContext:
      "Hasthampatti (636007) combines heritage residential streets with busy institutional and commercial pockets. Many older homes here benefit from systematic rewiring and proper copper earthing.",
    propertyProfile:
      "Heritage independent houses, classic family bungalows, offices, and institutional buildings.",
    commonElectricalIssues: [
      "Brittle 25+ year old house wiring with missing earth continuity and zero shock protection",
      "Mild electric shocks on bathroom taps, washing machines, or metal fridge bodies due to faulty earthing",
      "High neutral-to-earth voltage causing EV chargers and sensitive electronics to fault",
      "Replacing legacy wooden switchboards with fire-retardant modular boxes and MCBs",
    ],
    recommendedServices: [
      "house-wiring-rewiring",
      "db-panel-upgrades",
      "electrical-repairs-troubleshooting",
    ],
    whatsappMessage:
      "Hi Althaf, I need an electrician in Hasthampatti (636007), Salem. Requirement: ",
  },
  {
    slug: "shevapet-arisipalayam",
    name: "Shevapet & Arisipalayam",
    pin: "636002 / 636009",
    eta: "20–35 mins",
    headline: "Commercial & Residential Electrician in Shevapet & Arisipalayam, Salem",
    metaDescription:
      "Electrician in Shevapet & Arisipalayam (636002 / 636009), Salem. Commercial shop wiring, godown panels, 3-phase fault repair & preventative AMC.",
    corridorContext:
      "Shevapet (636002) and Arisipalayam (636009) are the commercial and trading heart of Salem, packed with wholesale shops, godowns, workshops, and compact residences.",
    propertyProfile:
      "Wholesale trading shops, storage godowns, textile/packaging workshops, and mixed-use residential-commercial buildings.",
    commonElectricalIssues: [
      "3-phase main switch and MCCB overheating under heavy commercial daytime loads",
      "Phase failure or loose service-wire lugs cutting power to shop billing counters and shutters",
      "High-bay LED and godown aisle lighting upgrades for lower TANGEDCO electricity bills",
      "Old commercial-residential mixed wiring needing clean circuit separation and AMC checks",
    ],
    recommendedServices: [
      "commercial-electrical-amc",
      "electrical-repairs-troubleshooting",
      "db-panel-upgrades",
    ],
    whatsappMessage:
      "Hi Althaf, I need electrical service in Shevapet / Arisipalayam, Salem. Requirement: ",
  },
];

export function getAreaBySlug(slug: string): SalemArea | undefined {
  return SALEM_AREAS.find((a) => a.slug === slug);
}
