export type ProjectCategory =
  | "All"
  | "DB Upgrades"
  | "House Wiring"
  | "EV & Inverter"
  | "Commercial";

export interface ProjectCase {
  id: string;
  tag: string;
  category: Exclude<ProjectCategory, "All">;
  title: string;
  locality: string;
  scope: string;
  materialsUsed: string[];
  safetyTestsPassed: string[];
  duration: string;
  beforeLabel: string;
  afterLabel: string;
  beforeNotes: string[];
  afterNotes: string[];
  visualVariant: "db-upgrade" | "house-wiring" | "ev-inverter" | "commercial";
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "DB Upgrades",
  "House Wiring",
  "EV & Inverter",
  "Commercial",
];

export const PROJECTS: ProjectCase[] = [
  {
    id: "suramangalam-tpn-db",
    tag: "CASE 01 / DB UPGRADE",
    category: "DB Upgrades",
    title: "3-Phase TPN Distribution Board & SPD Overhaul",
    locality: "Suramangalam, Salem – 636005",
    scope:
      "Replaced an open, tangled 3-phase fuse board with a 12-way TPN double-door DB, 30mA RCCB shock protection, Type-2 SPD, and balanced R-Y-B load circuits.",
    materialsUsed: [
      "Schneider Electric 12-Way TPN Double-Door DB",
      "63A 4P Isolator + 63A 30mA RCCB",
      "Type-2 Surge Protection Device (SPD)",
      "Polycab FRLS 4.0 / 6.0 sq.mm Copper",
    ],
    safetyTestsPassed: [
      "30mA RCCB trip test (< 30ms)",
      "Neutral-to-Earth < 1.2V",
      "Balanced R-Y-B phase current within 10%",
    ],
    duration: "5.5 Hours",
    beforeLabel: "Before: Unlabeled Open Fuse Board",
    afterLabel: "After: Dressed 3-Phase TPN + RCCB + SPD",
    beforeNotes: [
      "Exposed copper strands & melted neutral link",
      "Zero RCCB shock protection",
      "Unbalanced single-phase overload",
    ],
    afterNotes: [
      "Ferrules & insulated copper busbar dressing",
      "30mA RCCB + Type-2 Surge Protection",
      "Laminated room-by-room circuit directory",
    ],
    visualVariant: "db-upgrade",
  },
  {
    id: "fairlands-ev-7kw",
    tag: "CASE 02 / EV CHARGING",
    category: "EV & Inverter",
    title: "7.4kW Home EV Wall-Box & Dedicated Earthing",
    locality: "Fairlands, Salem – 636016",
    scope:
      "Installed a continuous 6.0 sq.mm Polycab armoured/FRLS run from main meter board to covered porch with 40A RCBO and independent earthing pit verification.",
    materialsUsed: [
      "Polycab 6.0 sq.mm 3-Core FRLS Copper",
      "Legrand 40A 30mA Type-A RCBO",
      "IP65 Weatherproof Isolator Enclosure",
    ],
    safetyTestsPassed: [
      "Earth resistance & N-E < 1.0V verified",
      "Continuous 32A thermal lug check",
      "Zero joint run from DB to EVSE",
    ],
    duration: "3.5 Hours",
    beforeLabel: "Before: Extension Cord & Earthing Error",
    afterLabel: "After: Dedicated 7.4kW RCBO Line",
    beforeNotes: [
      "16A extension cord overheating",
      "Charger blocking on high N-E voltage",
      "No dedicated RCBO protection",
    ],
    afterNotes: [
      "6.0 sq.mm zero-joint dedicated line",
      "40A 30mA Type-A RCBO protection",
      "Verified < 1.0V Neutral-to-Earth",
    ],
    visualVariant: "ev-inverter",
  },
  {
    id: "hasthampatti-rewiring",
    tag: "CASE 03 / HOUSE WIRING",
    category: "House Wiring",
    title: "Full 3BHK Heritage Home Rewiring & Earthing",
    locality: "Hasthampatti, Salem – 636007",
    scope:
      "Stripped 28-year-old brittle wiring and installed concealed PVC conduits with segregated lighting, 16A power, 25A AC lines, and continuous green earthing.",
    materialsUsed: [
      "Finolex FRLS 1.5 / 2.5 / 4.0 sq.mm Coils",
      "Legrand Myrius Modular Switchboards",
      "Havells 12-Way SPN DB with 30mA RCCB",
    ],
    safetyTestsPassed: [
      "100% socket polarity pass",
      "Continuous earth continuity to all 3-pins",
      "Insulation resistance verified",
    ],
    duration: "4 Days (Occupied Home)",
    beforeLabel: "Before: Brittle Old Wire & No Earthing",
    afterLabel: "After: Segregated FRLS Conduit & Modular",
    beforeNotes: [
      "2-pin ungrounded outlets",
      "Shared lighting + AC circuit",
      "Sparking wooden switchboards",
    ],
    afterNotes: [
      "Dedicated 4.0 sq.mm lines per AC",
      "Color-coded FRLS copper + green earth",
      "Flush modular plates with RCCB",
    ],
    visualVariant: "house-wiring",
  },
  {
    id: "shevapet-commercial-panel",
    tag: "CASE 04 / COMMERCIAL",
    category: "Commercial",
    title: "Wholesale Showroom 3-Phase MCCB & Lighting Panel",
    locality: "Shevapet, Salem – 636002",
    scope:
      "Upgraded main commercial distribution panel with L&T 100A MCCB, phase indicator lamps, contactor-controlled signage timer, and balanced floor circuits.",
    materialsUsed: [
      "L&T Switchgear 100A 4P MCCB",
      "Schneider 3-Phase Busbar Chamber",
      "Automated Timer + Contactor for Signage",
    ],
    safetyTestsPassed: [
      "Peak-load clamp test balanced",
      "Terminal torque & thermal scan pass",
      "Zero voltage drop on billing UPS",
    ],
    duration: "6 Hours (Sunday Downtime)",
    beforeLabel: "Before: Overheating Main Switch",
    afterLabel: "After: L&T MCCB + Balanced Distribution",
    beforeNotes: [
      "Charred main switch terminals",
      "Frequent evening phase trips",
      "Manual signage switching",
    ],
    afterNotes: [
      "100A MCCB with phase indicators",
      "Balanced 3-phase floor distribution",
      "Auto timer-controlled facade lighting",
    ],
    visualVariant: "commercial",
  },
];
