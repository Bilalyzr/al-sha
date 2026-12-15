export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  tag: string;
  title: string;
  shortTitle: string;
  summary: string;
  startingRate: string;
  rateUnit: string;
  specHighlights: string[];
  symptomsSolved: string[];
  executionChecklist: string[];
  safetyStandards: string[];
  brandsSupported: string[];
  whatsappMessage: string;
  faqs: ServiceFaq[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "electrical-repairs-troubleshooting",
    index: "01",
    tag: "01 / FAULT REPAIR",
    title: "Electrical Repairs & Troubleshooting",
    shortTitle: "Repairs & Fault Troubleshooting",
    summary:
      "Root-cause fault tracing for frequent MCB/RCCB tripping, burnt 16A power sockets, phase loss, and earth leakage using clamp meters and continuity testers.",
    startingRate: "₹350",
    rateUnit: "onwards (inspection waived on repair)",
    specHighlights: [
      "Clamp-meter & insulation fault isolation",
      "Burnt 16A / 25A socket & switch replacement",
      "Phase imbalance & neutral drop correction",
    ],
    symptomsSolved: [
      "RCCB or ELCB tripping repeatedly during rain or when geyser/AC turns on",
      "Burning smell or heat marks around 16A kitchen, AC, or motor sockets",
      "Flickering LED lights or voltage drops across specific rooms",
      "Single-phase or 3-phase main isolator failure and loose neutral links",
    ],
    executionChecklist: [
      "Isolate faulty sub-circuit without shutting down unaffected rooms where possible",
      "Measure line-to-neutral and line-to-earth voltage with calibrated multimeter",
      "Inspect terminal lug tightness, burnt insulation, and wire gauge adequacy",
      "Replace damaged accessories with genuine Polycab/Legrand/Havells parts",
      "Run load test and verify 30mA RCCB trip response before handover",
    ],
    safetyStandards: [
      "Zero-tape twisted-joint policy inside junction boxes",
      "Proper ferrule/lug termination on 4.0 sq.mm and 6.0 sq.mm conductors",
      "Full polarity verification on every repaired socket outlet",
    ],
    brandsSupported: ["Havells", "Legrand", "Schneider Electric", "Polycab", "L&T Switchgear"],
    whatsappMessage:
      "Hi Althaf, I need Electrical Fault Troubleshooting in Salem. Issue: ",
    faqs: [
      {
        question: "Why does my RCCB keep tripping even when appliances are switched off?",
        answer:
          "An RCCB trips on earth leakage (typically 30mA), which often happens when moisture enters an outdoor junction box, a geyser heating element leaks current, or neutral and earth wires touch inside a damp wall conduit. We isolate each circuit to pinpoint the exact leakage path.",
      },
      {
        question: "Is the ₹250 inspection fee charged if I proceed with the repair?",
        answer:
          "No. The ₹250 visit and diagnostic fee is 100% waived when you approve the repair or replacement work on the spot.",
      },
      {
        question: "Can you replace just a melted 16A AC or kitchen socket safely?",
        answer:
          "Yes, and we also inspect the wire behind the socket. Simply swapping a melted socket without trimming oxidized copper or checking the MCB rating causes repeat melting.",
      },
    ],
  },
  {
    slug: "house-wiring-rewiring",
    index: "02",
    tag: "02 / HOUSE WIRING",
    title: "House Wiring & Rewiring",
    shortTitle: "House Wiring & Rewiring",
    summary:
      "New construction concealed PVC conduit wiring and safe full-home rewiring for older Salem residences with segregated lighting, power, and AC circuits.",
    startingRate: "₹1,800",
    rateUnit: "per point / custom room quote",
    specHighlights: [
      "FRLS copper conductors (1.5 / 2.5 / 4.0 / 6.0 sq.mm)",
      "Dedicated circuits for AC, geyser & kitchen loads",
      "Color-coded phase, neutral & green earthing",
    ],
    symptomsSolved: [
      "Brittle, decades-old rubber/PVC wiring with no earth conductor",
      "Overloaded single circuit feeding lights, fridge, and AC together",
      "New residential floor, renovation, or kitchen remodel needing concealed conduits",
      "Loose non-modular switchboards with sparking toggles",
    ],
    executionChecklist: [
      "Map room-by-room load schedule (6A lighting vs 16A/20A heavy appliance lines)",
      "Lay heavy-gauge ISI PVC conduits with gentle bends and junction accessibility",
      "Pull Polycab or Finolex FRLS copper wires with strict R/Y/B, Black, and Green color coding",
      "Install modular metal boxes flush-aligned with plaster level",
      "Conduct continuity, insulation, and polarity tests across every point",
    ],
    safetyStandards: [
      "Minimum 1.5 sq.mm for lighting, 2.5 sq.mm for 16A sockets, 4.0 sq.mm for 1.5T/2T ACs",
      "Continuous green earthing conductor to every 3-pin socket",
      "IS/IEC compliant circuit segregation between power and lighting",
    ],
    brandsSupported: ["Polycab", "Finolex", "Legrand", "Havells", "Schneider Electric"],
    whatsappMessage:
      "Hi Althaf, I need a quote for House Wiring / Rewiring in Salem. Property size: ",
    faqs: [
      {
        question: "How do I know if my older Salem home needs full rewiring?",
        answer:
          "Warning signs include frequent socket overheating, absence of a green earthing wire, brittle insulation cracking behind switches, or a single main fuse/MCB running the entire floor.",
      },
      {
        question: "Which wire gauge do you use for 1.5 Ton ACs and geysers?",
        answer:
          "We pull dedicated 4.0 sq.mm FRLS copper conductors protected by a 20A or 25A C-curve MCB (depending on unit load), never tapping off bedroom lighting circuits.",
      },
      {
        question: "Do you supply materials or work with owner-supplied materials?",
        answer:
          "Both options are available. If you buy your own Polycab/Finolex coils and modular plates, we provide a clear bill of quantities so you only buy genuine lengths and correct ratings.",
      },
    ],
  },
  {
    slug: "db-panel-upgrades",
    index: "03",
    tag: "03 / DB PANELS",
    title: "DB & Panel Upgrades",
    shortTitle: "DB & Panel Upgrades",
    summary:
      "Neatly dressed double-door MCB/RCCB/RCBO distribution boards with 3-phase load balancing, surge protection devices (SPD), and printed circuit directories.",
    startingRate: "₹2,400",
    rateUnit: "labour onwards (8-way to 3-phase TPN)",
    specHighlights: [
      "30mA RCCB / RCBO shock & earth-leakage protection",
      "3-phase TPN load balancing & neutral busbar dressing",
      "Type-2 Surge Protection Device (SPD) & printed labels",
    ],
    symptomsSolved: [
      "Tangled, unlabeled main board with bypassed fuses or overheating busbars",
      "Single-phase or 3-phase home lacking 30mA RCCB human-safety trip protection",
      "Unbalanced 3-phase load causing frequent TANGEDCO phase fuse blowouts",
      "Voltage spikes damaging inverter boards, TVs, and AC PCBs",
    ],
    executionChecklist: [
      "Audit existing connected load and split circuits evenly across R, Y, and B phases",
      "Mount double-door IP43 metal DB enclosure flush or surface-aligned",
      "Install Isolator/MCCB, 30mA RCCB (or per-circuit RCBOs), SPD, and C-curve MCBs",
      "Dress all incoming/outgoing conductors with cable ties and insulated copper busbars",
      "Test 30mA RCCB trip time, torque every terminal, and affix laminated circuit directory",
    ],
    safetyStandards: [
      "30mA RCCB mandatory on residential outgoing circuits",
      "Separate neutral & earth brass busbars with zero shared loose strands",
      "Clear circuit numbering matching room switches",
    ],
    brandsSupported: ["Schneider Electric", "Legrand", "L&T Switchgear", "Havells"],
    whatsappMessage:
      "Hi Althaf, I want to upgrade my Distribution Board (DB Panel) in Salem. ",
    faqs: [
      {
        question: "What is the difference between an MCB and an RCCB/RCBO?",
        answer:
          "An MCB protects wires from overload and short circuits, while a 30mA RCCB protects people from electric shock and earth leakage fires. An RCBO combines both in one module per circuit.",
      },
      {
        question: "Should I install a Surge Protection Device (SPD) in Salem?",
        answer:
          "Yes, especially in areas with overhead TANGEDCO lines or frequent summer/monsoon switching surges. A Type-2 SPD diverts transient spikes safely to earth before they burn expensive inverter or AC boards.",
      },
      {
        question: "How long does a full DB panel replacement take?",
        answer:
          "A standard single-phase 8-way or 12-way DB upgrade takes 3 to 4 hours. A 3-phase TPN board with phase balancing and circuit tracing typically takes 5 to 7 hours.",
      },
    ],
  },
  {
    slug: "inverter-ups-generator-wiring",
    index: "04",
    tag: "04 / BACKUP POWER",
    title: "Inverter, UPS & Generator Wiring",
    shortTitle: "Inverter, UPS & Generator",
    summary:
      "Clean single-wire or dedicated inverter backup wiring, tubular battery setup, and manual/automatic changeover switches with zero back-feed hazard.",
    startingRate: "₹1,200",
    rateUnit: "onwards (setup & circuit integration)",
    specHighlights: [
      "Zero back-feed isolator & changeover wiring",
      "Selective backup circuit segregation (lights/fans/Wi-Fi)",
      "Heavy-duty 2.5/4.0 sq.mm inverter output line",
    ],
    symptomsSolved: [
      "Inverter tripping on overload because geyser or AC was left on backup",
      "Humming fans or flickering lights during power changeover",
      "Unsafe double-male plug cords used to back-feed house wiring",
      "New home or office needing clean 1-phase/3-phase generator changeover",
    ],
    executionChecklist: [
      "Identify essential backup loads (ceiling fans, LED lights, router, study sockets)",
      "Run dedicated inverter phase conductor to selected switchboards",
      "Ensure complete isolation of high-draw appliances (AC, geyser, motor)",
      "Install rotary or modular changeover switch with proper earthing",
      "Simulate TANGEDCO mains cut to verify seamless backup transition",
    ],
    safetyStandards: [
      "Strict single-line neutral reference to prevent floating voltage",
      "No back-feed into TANGEDCO meter/pole during outages",
      "Proper ventilation & terminal anti-corrosion dressing on battery leads",
    ],
    brandsSupported: ["Polycab", "Finolex", "Havells", "Schneider Electric", "L&T Switchgear"],
    whatsappMessage:
      "Hi Althaf, I need Inverter / UPS / Changeover wiring in Salem. ",
    faqs: [
      {
        question: "Why does my inverter trip immediately when the power goes out?",
        answer:
          "Usually a heavy appliance like a fridge, iron box, or geyser is accidentally wired onto the inverter line, or the battery terminals are loose/sulfated. We segregate heavy loads out of the backup circuit.",
      },
      {
        question: "Can you wire an inverter without breaking walls?",
        answer:
          "In most modular homes, we can route the dedicated inverter phase line cleanly through existing concealed conduits from the DB to your switchboards.",
      },
    ],
  },
  {
    slug: "ev-charger-installation",
    index: "05",
    tag: "05 / EV CHARGING",
    title: "EV Charger Installation",
    shortTitle: "EV Charger Installation",
    summary:
      "Dedicated 16A scooter sockets and 3.3kW / 7.4kW wall-box EV car charger lines from your meter/DB with independent earthing and Type-A/RCBO protection.",
    startingRate: "₹2,200",
    rateUnit: "onwards (16A point) / custom 7.4kW cable run",
    specHighlights: [
      "Dedicated 4.0 / 6.0 sq.mm armoured or FRLS cable run",
      "Independent chemical/copper earthing verification",
      "30mA RCBO / Type-A protection & IP65 outdoor box",
    ],
    symptomsSolved: [
      "EV car or scooter charger throwing 'Earthing Fault' error and refusing to charge",
      "Extension cord overheating during overnight EV charging",
      "Parking pillar or porch needing weatherproof IP65 16A or 7.4kW wall-box setup",
      "Sanctioned load check before installing a 7.4kW AC fast charger",
    ],
    executionChecklist: [
      "Verify TANGEDCO meter/DB spare capacity and earthing voltage (< 2V Neutral-to-Earth)",
      "Route dedicated 4.0 sq.mm (3.3kW) or 6.0 sq.mm (7.4kW) cable from main DB to parking bay",
      "Install dedicated 32A/40A MCB + 30mA RCBO or Type-A RCCB protection",
      "Mount IP65 weatherproof socket or OEM wall-box charger with heavy-duty lugs",
      "Test live vehicle charging draw and thermal stability at terminals",
    ],
    safetyStandards: [
      "Independent earth continuity verified (< 2V N-E) for OEM EVSE compliance",
      "Zero joints along the main EV charging cable run",
      "Weatherproof IP65 enclosure for open-air or semi-covered parking",
    ],
    brandsSupported: ["Polycab", "Finolex", "Schneider Electric", "Legrand", "L&T Switchgear"],
    whatsappMessage:
      "Hi Althaf, I need an EV Charger installation quote in Salem. Vehicle/Charger type: ",
    faqs: [
      {
        question: "Why does my Ather, Ola, or Tata EV charger show an Earthing Error?",
        answer:
          "Modern EV chargers check Neutral-to-Earth voltage before starting. If your home earthing is weak, disconnected, or exceeding 2–3V, the charger blocks power. We test and restore proper earthing.",
      },
      {
        question: "What cable size is required for a 7.4kW home EV charger?",
        answer:
          "A 7.4kW single-phase charger draws ~32A continuously for hours. We use a continuous 6.0 sq.mm (or 10 sq.mm for long runs over 25m) copper conductor with a 40A RCBO/MCB.",
      },
    ],
  },
  {
    slug: "lighting-appliance-points",
    index: "06",
    tag: "06 / LIGHTING & APPLIANCES",
    title: "Lighting & Appliance Points",
    shortTitle: "Lighting & Appliance Points",
    summary:
      "Precision installation of false-ceiling LED profiles, BLDC ceiling fans, 20A/25A AC & geyser power points, chimney exhausts, and outdoor security lighting.",
    startingRate: "₹450",
    rateUnit: "onwards per fixture / heavy point",
    specHighlights: [
      "False-ceiling COB, cove & LED profile driver wiring",
      "20A / 25A metal-clad AC & geyser starter points",
      "BLDC fan, exhaust & stabilizer mounting",
    ],
    symptomsSolved: [
      "Flickering false-ceiling strip lights due to poorly ventilated LED drivers",
      "New 1.5T/2T split AC or instant geyser needing a safe 20A/25A DP switch point",
      "Unbalanced ceiling fans wobbling or humming on old regulators",
      "Dark driveway, gate, or terrace needing weatherproof timer/sensor lighting",
    ],
    executionChecklist: [
      "Verify ceiling cutout alignment and driver accessibility for maintenance",
      "Install dedicated 20A/25A DP switch or industrial socket for ACs and geysers",
      "Use proper wall anchors and safety wire for heavy chandeliers or BLDC fans",
      "Seal outdoor light junctions against Salem monsoon moisture",
      "Verify balanced load and clean switch-plate alignment",
    ],
    safetyStandards: [
      "Double-pole isolation for geysers and outdoor water-pump circuits",
      "Accessible placement of LED SMPS drivers above false ceilings",
      "Correct ampere rating matching appliance nameplate",
    ],
    brandsSupported: ["Havells", "Legrand", "Polycab", "Schneider Electric"],
    whatsappMessage:
      "Hi Althaf, I need Lighting / AC / Geyser point installation in Salem. ",
    faqs: [
      {
        question: "Why do false-ceiling LED strip drivers fail quickly?",
        answer:
          "Cheap drivers trapped in sealed gypsum pockets overheat. We mount quality drivers near accessible COB cutouts with clean 230V/12V/24V terminations.",
      },
      {
        question: "Can you install a 25A AC point with a metal-clad socket and MCB?",
        answer:
          "Yes. For 1.5 Ton and 2 Ton inverter ACs, we recommend a 25A metal-clad or modular DP starter unit fed by a dedicated 4.0 sq.mm line.",
      },
    ],
  },
  {
    slug: "commercial-electrical-amc",
    index: "07",
    tag: "07 / COMMERCIAL AMC",
    title: "Commercial Electrical & AMC",
    shortTitle: "Commercial Electrical & AMC",
    summary:
      "3-phase panel balancing, showroom/clinic lighting, office UPS distribution, and preventative Annual Maintenance Contracts (AMC) for Salem businesses.",
    startingRate: "₹3,500",
    rateUnit: "onwards (commercial visit / AMC quote)",
    specHighlights: [
      "3-phase load balancing & MCCB/TPN panel servicing",
      "Clinics, retail showrooms, offices & textile units",
      "Scheduled thermal/torque checks & priority fault response",
    ],
    symptomsSolved: [
      "Commercial shop or clinic losing a phase during peak customer hours",
      "Overheating 3-phase main panel lugs in textile or small industrial units",
      "Showroom track lighting & signage requiring clean timer/contactor control",
      "Businesses needing predictable quarterly preventative checks under one specialist",
    ],
    executionChecklist: [
      "Measure R-Y-B phase currents with clamp meter during peak operating load",
      "Rebalance single-phase branch loads across all three phases",
      "Inspect main MCCB, busbar joints, and capacitor/starter contactors",
      "Label all commercial sub-DB circuits for fast staff identification",
      "Deliver written inspection & safety test log after each AMC visit",
    ],
    safetyStandards: [
      "Lockout/tagout discipline during panel servicing",
      "Torque verification on high-ampere MCCB and busbar terminals",
      "30mA/100mA RCCB protection on staff & customer-facing outlets",
    ],
    brandsSupported: ["L&T Switchgear", "Schneider Electric", "Legrand", "Havells", "Polycab"],
    whatsappMessage:
      "Hi Althaf, I want to discuss Commercial Electrical work / AMC in Salem. Business type: ",
    faqs: [
      {
        question: "Do you handle after-hours electrical work for clinics and retail shops?",
        answer:
          "Yes. For commercial showrooms, clinics, and offices in Fairlands, Five Roads, and Shevapet, we can schedule panel upgrades after closing hours to avoid business downtime.",
      },
      {
        question: "What is included in a Commercial Electrical AMC?",
        answer:
          "Scheduled quarterly DB torque & thermal checks, phase load balancing, RCCB trip testing, signage/lighting upkeep, and priority same-day fault response.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
