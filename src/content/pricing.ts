export interface RateRow {
  code: string;
  service: string;
  scope: string;
  startingRate: string;
  notes: string;
}

export const STARTING_RATE_CARD: RateRow[] = [
  {
    code: "01",
    service: "Fault Inspection & Diagnostics",
    scope: "On-site fault tracing across Salem city",
    startingRate: "₹250",
    notes: "100% waived when repair work proceeds",
  },
  {
    code: "02",
    service: "Socket / Switch / Regulator Repair",
    scope: "6A/16A burnt socket or fan regulator swap",
    startingRate: "₹350",
    notes: "Labour only; OEM parts billed at MRP/actuals",
  },
  {
    code: "03",
    service: "AC (20A/25A) or Geyser Power Point",
    scope: "Dedicated DP switch/metal-clad point",
    startingRate: "₹650",
    notes: "Excludes long concealed cable runs",
  },
  {
    code: "04",
    service: "Inverter & Battery Wiring",
    scope: "Single-line backup integration + changeover",
    startingRate: "₹1,200",
    notes: "Up to 8–10 essential points",
  },
  {
    code: "05",
    service: "EV Scooter / Car Charger Point",
    scope: "16A IP65 point or 7.4kW RCBO line",
    startingRate: "₹2,200",
    notes: "Cable length priced per meter (4.0/6.0 sq.mm)",
  },
  {
    code: "06",
    service: "Single-Phase DB Panel Upgrade",
    scope: "8-way / 12-way SPN DB + RCCB + labeling",
    startingRate: "₹2,400",
    notes: "Labour; Schneider/Legrand/Havells DB extra",
  },
  {
    code: "07",
    service: "3-Phase TPN DB Upgrade & Balancing",
    scope: "TPN double-door DB + SPD + phase balancing",
    startingRate: "₹4,500",
    notes: "Includes clamp-meter load balancing",
  },
  {
    code: "08",
    service: "House Wiring / Full Rewiring",
    scope: "Concealed PVC conduit + FRLS wiring",
    startingRate: "₹1,800 / pt",
    notes: "Custom room/sq.ft package after site survey",
  },
];

export type PropertyType = "Apartment / Flat" | "Independent Home" | "Shop / Commercial";
export type EstimatorCategory =
  | "Fault Repair & Troubleshooting"
  | "DB & Panel Upgrade"
  | "Inverter / EV Charger Setup"
  | "House Wiring / Rewiring";

export interface EstimatorScopeOption {
  id: string;
  label: string;
  description: string;
  minInr: number;
  maxInr: number;
  duration: string;
}

export const ESTIMATOR_CONFIG: Record<EstimatorCategory, EstimatorScopeOption[]> = {
  "Fault Repair & Troubleshooting": [
    {
      id: "minor-fault",
      label: "Single Socket / Switch / Fan Fault",
      description: "Replace burnt 6A/16A socket, regulator, or localized loose contact.",
      minInr: 350,
      maxInr: 750,
      duration: "45–90 mins",
    },
    {
      id: "rccb-trip",
      label: "RCCB Tripping / Earth Leakage Trace",
      description: "Circuit-by-circuit insulation & neutral-earth leakage isolation.",
      minInr: 650,
      maxInr: 1600,
      duration: "1.5–3 hours",
    },
    {
      id: "phase-loss",
      label: "Main Isolator / 3-Phase Fault",
      description: "Main panel lug repair, phase loss restoration, or burnt cutout replacement.",
      minInr: 950,
      maxInr: 2500,
      duration: "2–4 hours",
    },
  ],
  "DB & Panel Upgrade": [
    {
      id: "spn-db",
      label: "Single-Phase DB + 30mA RCCB Upgrade",
      description: "8-way or 12-way double-door DB dressing with labeled MCBs & RCCB.",
      minInr: 2400,
      maxInr: 4200,
      duration: "3–4 hours",
    },
    {
      id: "tpn-db",
      label: "3-Phase TPN DB + SPD + Load Balancing",
      description: "Full 3-phase panel overhaul with Type-2 surge protection & phase balancing.",
      minInr: 4500,
      maxInr: 7800,
      duration: "5–7 hours",
    },
    {
      id: "rcbo-upgrade",
      label: "Per-Circuit RCBO Safety Conversion",
      description: "Upgrade critical AC/geyser/kitchen circuits to individual RCBO modules.",
      minInr: 3000,
      maxInr: 5500,
      duration: "3–5 hours",
    },
  ],
  "Inverter / EV Charger Setup": [
    {
      id: "inverter-std",
      label: "Home Inverter + Backup Segregation",
      description: "Clean single-wire backup routing with zero back-feed isolation.",
      minInr: 1200,
      maxInr: 2400,
      duration: "2–3 hours",
    },
    {
      id: "ev-16a",
      label: "16A EV Scooter Point (IP65)",
      description: "Weatherproof 16A socket + MCB + earthing check at parking bay.",
      minInr: 2200,
      maxInr: 3800,
      duration: "2–3 hours",
    },
    {
      id: "ev-7kw",
      label: "7.4kW EV Car Wall-Box Line",
      description: "Dedicated 6.0 sq.mm cable run, 40A RCBO & < 2V earthing verification.",
      minInr: 3800,
      maxInr: 7500,
      duration: "3–5 hours",
    },
  ],
  "House Wiring / Rewiring": [
    {
      id: "single-room",
      label: "Single Room / Kitchen Rewiring",
      description: "Concealed or casing-cap FRLS rewiring with modular switchboard.",
      minInr: 5500,
      maxInr: 11000,
      duration: "1–2 days",
    },
    {
      id: "2bhk-rewire",
      label: "2BHK Full Rewiring (Labour)",
      description: "Segregated lighting, 16A power, AC circuits & green earthing.",
      minInr: 18000,
      maxInr: 28000,
      duration: "3–4 days",
    },
    {
      id: "3bhk-rewire",
      label: "3BHK / Duplex Full Wiring (Labour)",
      description: "Complete multi-circuit FRLS wiring, 3-phase DB & modular fit-out.",
      minInr: 26000,
      maxInr: 42000,
      duration: "4–6 days",
    },
  ],
};
