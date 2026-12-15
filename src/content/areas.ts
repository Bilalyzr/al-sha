export interface AreaFaq {
  question: string;
  answer: string;
}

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
  faqs: AreaFaq[];
}

export const SALEM_AREAS: SalemArea[] = [
  {
    slug: "suramangalam",
    name: "Suramangalam",
    pin: "636005",
    eta: "15–25 mins (Home Base)",
    headline: "Trusted Electrician in Suramangalam, Salem – 636005",
    metaDescription:
      "Direct master electrician in Suramangalam (636005), near Salem Junction. Fast fault repair, MCB/RCCB DB upgrades, house wiring & EV charger setup by Althaf Ahmed.",
    corridorContext:
      "Al-Sha Electric Work is based right here in the Suramangalam / Meyyanur corridor (Salem – 636005). Because we live and work locally near Salem Junction, urgent fault calls and scheduled home inspections reach you quickly without cross-city travel delays.",
    propertyProfile:
      "Independent family homes, railway-quarter adjacent houses, new duplex builds, and busy commercial shops along Junction Main Road.",
    commonElectricalIssues: [
      "Older independent houses still using exposed porcelain fuses without a 30mA RCCB safety switch",
      "Burnt 16A kitchen, mixer, or geyser sockets from shared overloaded wires",
      "Rainwater moisture tripping outdoor borewell motor starters and gate lights",
      "New duplex homes needing clean 3-phase DB box dressing and inverter wiring",
    ],
    recommendedServices: [
      "electrical-repairs-troubleshooting",
      "db-panel-upgrades",
      "inverter-ups-generator-wiring",
    ],
    whatsappMessage:
      "Hi Althaf, I need an electrician in Suramangalam (636005). Here is what I need: ",
    faqs: [
      {
        question: "How fast can you reach Suramangalam for a sudden power fault?",
        answer:
          "Since our base is right in the Suramangalam / Meyyanur corridor, we usually reach within 15 to 25 minutes for urgent calls during working hours.",
      },
      {
        question: "Do you handle small repairs like a single burnt geyser switch?",
        answer:
          "Yes. Whether it is one burnt 16A socket or a full house DB upgrade, we give the same careful attention and test the circuit properly.",
      },
      {
        question: "Is the ₹250 inspection fee waived in Suramangalam too?",
        answer:
          "Yes—across all Salem areas, the ₹250 visit charge is 100% waived when you go ahead with the repair or installation.",
      },
    ],
  },
  {
    slug: "meyyanur-five-roads",
    name: "Meyyanur & Five Roads",
    pin: "636004 / 636005",
    eta: "15–30 mins",
    headline: "Electrician in Meyyanur & Five Roads, Salem",
    metaDescription:
      "Reliable electrician in Meyyanur & Five Roads, Salem. Apartment DB upgrades, inverter wiring, AC/geyser points & commercial showroom maintenance.",
    corridorContext:
      "Meyyanur, Five Roads, and the Jawahar Mills belt are among Salem's busiest apartment and commercial neighborhoods. We handle everything from apartment inverter wiring and AC socket upgrades to clinic and showroom 3-phase balancing.",
    propertyProfile:
      "Multi-storey apartment flats, retail showrooms, diagnostic clinics, and modern offices around Five Roads.",
    commonElectricalIssues: [
      "Apartment inverters tripping because kitchen fridges or heavy plugs were left on backup",
      "Breakers tripping when two split ACs and a geyser run at the same time",
      "Showrooms and clinics needing balanced 3-phase power and LED profile lighting fixes",
      "Stilt-parking 16A EV scooter and car charging point installations",
    ],
    recommendedServices: [
      "inverter-ups-generator-wiring",
      "db-panel-upgrades",
      "commercial-electrical-amc",
    ],
    whatsappMessage:
      "Hi Althaf, I need electrical service in Meyyanur / Five Roads, Salem. Details: ",
    faqs: [
      {
        question: "Can you wire an EV charging point in our apartment stilt parking?",
        answer:
          "Yes. We inspect your meter board, run a dedicated cable neatly inside PVC conduits, and install a lockable weatherproof IP65 socket box.",
      },
      {
        question: "Do you service clinics and retail shops near Five Roads?",
        answer:
          "Yes, and we can schedule main panel upgrades on Sundays or after closing hours so your clinic or shop does not lose business time.",
      },
      {
        question: "Why does my apartment MCB trip only in the afternoon?",
        answer:
          "Afternoon heat makes ACs and fridges draw higher current. A weak or slightly undersized MCB trips once it heats up—we test the actual load and fix it safely.",
      },
    ],
  },
  {
    slug: "fairlands",
    name: "Fairlands",
    pin: "636016",
    eta: "20–35 mins",
    headline: "Specialist Electrician in Fairlands, Salem – 636016",
    metaDescription:
      "Master electrician in Fairlands, Salem (636016). Home EV charger installation, 3-phase DB panel upgrades, concealed rewiring & surge protection.",
    corridorContext:
      "Fairlands (636016) is home to spacious independent houses, renovated villas, and boutique clinics where neat wall finishes, reliable 3-phase power, and safe home EV charging matter most.",
    propertyProfile:
      "Independent bungalows, renovated villas, multi-AC family homes, and boutique clinics.",
    commonElectricalIssues: [
      "Home 3.3kW and 7.4kW EV wall-box installations needing dedicated cables and strong earthing",
      "Older 3-phase panels struggling with 3–4 inverter ACs and modular kitchen appliances",
      "Adding surge protection (SPD) to safeguard smart TVs and HVAC inverter boards",
      "Renovation rewiring with clean Legrand or Schneider modular switchboards",
    ],
    recommendedServices: [
      "ev-charger-installation",
      "db-panel-upgrades",
      "house-wiring-rewiring",
    ],
    whatsappMessage:
      "Hi Althaf, I need electrical work in Fairlands (636016), Salem. Details: ",
    faqs: [
      {
        question: "My EV charger in Fairlands shows an Earthing Fault—can you fix it?",
        answer:
          "Yes. We measure the Neutral-to-Earth voltage at your porch, run a dedicated cable if needed, and ensure your earthing meets the < 2V requirement for Tata, MG, Ather, and Ola chargers.",
      },
      {
        question: "Will a DB upgrade leave messy marks on our painted wall?",
        answer:
          "No. We work cleanly, align double-door DB frames flush with the plaster, and keep the surrounding wall tidy.",
      },
      {
        question: "Can we buy our own Legrand or Schneider switches?",
        answer:
          "Yes. We give you the exact module list so you can purchase your preferred finishes directly, and we handle the complete installation and testing.",
      },
    ],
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
      "Alagapuram (636004) has many active family homes, upper-floor extensions, and residential colonies where safe circuit separation, inverter wiring, and monsoon RCCB troubleshooting are frequently needed.",
    propertyProfile:
      "Family homes, two-storey residences, upper-floor rental portions, and neighborhood clinics.",
    commonElectricalIssues: [
      "Inverters shutting off on overload due to unseparated geyser or kitchen sockets",
      "Setting up separate sub-DBs and wiring for newly built upper-floor portions",
      "RCCB safety switches tripping repeatedly during Salem's rainy season",
      "Upgrading legacy 15A plugs to safe 25A DP switches for new split ACs",
    ],
    recommendedServices: [
      "inverter-ups-generator-wiring",
      "lighting-appliance-points",
      "electrical-repairs-troubleshooting",
    ],
    whatsappMessage:
      "Hi Althaf, I need an electrician in Alagapuram (636004), Salem. Details: ",
    faqs: [
      {
        question: "Can you wire a separate DB box for our newly built first floor?",
        answer:
          "Yes. We install independent sub-DBs with their own 30mA RCCB and sub-meter routing so ground and first floors stay cleanly separated.",
      },
      {
        question: "Why do our bathroom taps give a mild shock when the geyser is on?",
        answer:
          "That indicates either a leaking geyser element or a broken earth wire. Switch off the geyser immediately and call us—we trace and fix earth leakage safely.",
      },
      {
        question: "Do you handle ceiling fan and false-ceiling LED installations?",
        answer:
          "Yes, including BLDC ceiling fans, stepped regulators, COB spotlights, and 25A AC starter points.",
      },
    ],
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
      "Hasthampatti (636007) includes many well-built older family residences alongside busy offices. Many homes built 20–30 years ago benefit tremendously from systematic rewiring, proper earthing, and modern 30mA RCCB protection.",
    propertyProfile:
      "Heritage independent houses, classic family bungalows, offices, and institutional spaces.",
    commonElectricalIssues: [
      "Brittle 25+ year old house wiring with no green earth wire to 3-pin sockets",
      "Mild electric shocks felt on washing machines, fridges, or metal taps",
      "Replacing aging wooden switchboards with fire-retardant modular boxes",
      "Upgrading old main fuse boards to safe double-door MCB + RCCB panels",
    ],
    recommendedServices: [
      "house-wiring-rewiring",
      "db-panel-upgrades",
      "electrical-repairs-troubleshooting",
    ],
    whatsappMessage:
      "Hi Althaf, I need an electrician in Hasthampatti (636007), Salem. Details: ",
    faqs: [
      {
        question: "Can you rewire an older Hasthampatti home while we are living in it?",
        answer:
          "Yes. We work one room or one circuit at a time so power stays on in the rest of the house and dust is cleaned up daily.",
      },
      {
        question: "Can we add earthing to our existing house without full rewiring?",
        answer:
          "Yes, for priority points like the kitchen, bathroom geyser, washing machine, and EV parking bay, we can run dedicated green earth lines and test the earth voltage.",
      },
      {
        question: "What wire brand do you recommend for rewiring?",
        answer:
          "We recommend genuine Polycab or Finolex FRLS (Flame Retardant Low Smoke) copper wires, which handle heat safely and last for decades.",
      },
    ],
  },
  {
    slug: "shevapet-arisipalayam",
    name: "Shevapet & Arisipalayam",
    pin: "636002 / 636009",
    eta: "20–35 mins",
    headline: "Commercial & Home Electrician in Shevapet & Arisipalayam, Salem",
    metaDescription:
      "Electrician in Shevapet & Arisipalayam (636002 / 636009), Salem. Commercial shop wiring, godown panels, 3-phase fault repair & preventative AMC.",
    corridorContext:
      "Shevapet (636002) and Arisipalayam (636009) are the trading and commercial heart of Salem. We help wholesale shops, godowns, workshops, and mixed-use homes keep their 3-phase panels cool, balanced, and fault-free.",
    propertyProfile:
      "Wholesale trading shops, storage godowns, small workshops, and mixed commercial-residential buildings.",
    commonElectricalIssues: [
      "3-phase main switches and MCCBs heating up under heavy daytime shop loads",
      "Sudden phase failure cutting power to billing counters or rolling shutters",
      "Godown aisle lighting upgrades to bright, energy-saving LED fixtures",
      "Mixed shop-and-home wiring needing clean circuit separation and regular AMC checks",
    ],
    recommendedServices: [
      "commercial-electrical-amc",
      "electrical-repairs-troubleshooting",
      "db-panel-upgrades",
    ],
    whatsappMessage:
      "Hi Althaf, I need electrical service in Shevapet / Arisipalayam, Salem. Details: ",
    faqs: [
      {
        question: "My shop loses one phase every evening—can you fix it permanently?",
        answer:
          "Yes. That usually happens when too many ACs or lights sit on one phase, overheating the main fuse. We measure all three phases and balance the load evenly.",
      },
      {
        question: "Can you upgrade our shop main panel on a Sunday?",
        answer:
          "Yes. We regularly do commercial panel replacements on Sundays or after closing hours in Shevapet so your trading hours are not interrupted.",
      },
      {
        question: "Do you provide regular maintenance for godowns and offices?",
        answer:
          "Yes, we offer simple quarterly preventative maintenance checks (AMC) to catch loose lugs and overheating switches before they cause a shutdown.",
      },
    ],
  },
];

export function getAreaBySlug(slug: string): SalemArea | undefined {
  return SALEM_AREAS.find((a) => a.slug === slug);
}
