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
    service: "Fault Inspection & Visit",
    scope: "On-site fault diagnosis across Salem city",
    startingRate: "₹250",
    notes: "100% waived when repair work proceeds",
  },
  {
    code: "02",
    service: "Socket, Switch or Regulator Repair",
    scope: "Replace burnt 6A/16A socket or fan regulator",
    startingRate: "₹350",
    notes: "Labour charge; branded parts at actuals",
  },
  {
    code: "03",
    service: "AC (20A/25A) or Geyser Point",
    scope: "Dedicated double-pole switch or metal-clad point",
    startingRate: "₹650",
    notes: "Excludes long new cable runs",
  },
  {
    code: "04",
    service: "Inverter & Battery Wiring",
    scope: "Single-line backup wiring & load separation",
    startingRate: "₹1,200",
    notes: "Up to 8–10 essential points",
  },
  {
    code: "05",
    service: "EV Scooter / Car Charger Point",
    scope: "16A weatherproof point or 7.4kW RCBO line",
    startingRate: "₹2,200",
    notes: "Cable length priced per meter",
  },
  {
    code: "06",
    service: "Single-Phase DB Panel Upgrade",
    scope: "8-way / 12-way DB box + 30mA RCCB + labels",
    startingRate: "₹2,400",
    notes: "Labour; Schneider/Legrand/Havells box extra",
  },
  {
    code: "07",
    service: "3-Phase TPN DB Upgrade",
    scope: "3-phase double-door DB + SPD + load balancing",
    startingRate: "₹4,500",
    notes: "Includes phase balancing & full testing",
  },
  {
    code: "08",
    service: "House Wiring / Full Rewiring",
    scope: "Concealed PVC conduit + FRLS copper wiring",
    startingRate: "₹1,800 / pt",
    notes: "Custom quote after room-by-room walkthrough",
  },
];

export const PRICING_FAQS = [
  {
    question: "Are wires, switches, and MCBs included in the estimate?",
    answer:
      "The estimator and starting rate card show transparent labour ranges. Branded materials (Polycab, Finolex, Schneider Electric, Legrand, Havells) are billed separately at actual shop price with no hidden markup.",
  },
  {
    question: "Do I pay if I only want an inspection and quote?",
    answer:
      "A standard ₹250 visit fee applies if we visit solely for fault diagnosis or inspection. If you approve the repair or installation work, that ₹250 is 100% waived.",
  },
  {
    question: "Can I buy my own wires, switches, and DB box?",
    answer:
      "Yes, absolutely. We can give you an exact shopping list of required coil lengths, breaker ratings, and switch modules so you can purchase them yourself from any dealer in Salem.",
  },
  {
    question: "Will the final bill ever exceed the agreed quote?",
    answer:
      "No. Before picking up tools, we explain the exact scope and confirm the labour cost with you. If any unexpected hidden fault turns up inside a wall or panel, we show it to you and agree before proceeding.",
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
      label: "Single Socket, Switch or Fan Fault",
      description: "Replace a burnt 6A/16A socket, fan regulator, or fix a loose wire.",
      minInr: 350,
      maxInr: 750,
      duration: "45–90 mins",
    },
    {
      id: "rccb-trip",
      label: "RCCB Tripping / Earth Leakage Trace",
      description: "Test each circuit to find moisture or appliance earth leakage.",
      minInr: 650,
      maxInr: 1600,
      duration: "1.5–3 hours",
    },
    {
      id: "phase-loss",
      label: "Main Isolator / 3-Phase Fault",
      description: "Fix burnt main switch lugs, phase loss, or loose neutral links.",
      minInr: 950,
      maxInr: 2500,
      duration: "2–4 hours",
    },
  ],
  "DB & Panel Upgrade": [
    {
      id: "spn-db",
      label: "Single-Phase DB + 30mA RCCB Upgrade",
      description: "8-way or 12-way double-door DB with neatly labeled MCBs & RCCB.",
      minInr: 2400,
      maxInr: 4200,
      duration: "3–4 hours",
    },
    {
      id: "tpn-db",
      label: "3-Phase TPN DB + SPD + Load Balancing",
      description: "Full 3-phase panel upgrade with surge protection & phase balancing.",
      minInr: 4500,
      maxInr: 7800,
      duration: "5–7 hours",
    },
    {
      id: "rcbo-upgrade",
      label: "Per-Circuit RCBO Safety Upgrade",
      description: "Add individual shock + overload RCBOs for AC, geyser, and kitchen.",
      minInr: 3000,
      maxInr: 5500,
      duration: "3–5 hours",
    },
  ],
  "Inverter / EV Charger Setup": [
    {
      id: "inverter-std",
      label: "Home Inverter + Backup Separation",
      description: "Clean backup routing so heavy appliances never overload the inverter.",
      minInr: 1200,
      maxInr: 2400,
      duration: "2–3 hours",
    },
    {
      id: "ev-16a",
      label: "16A EV Scooter Point (Weatherproof)",
      description: "IP65 lockable 16A socket + MCB + earthing check at parking bay.",
      minInr: 2200,
      maxInr: 3800,
      duration: "2–3 hours",
    },
    {
      id: "ev-7kw",
      label: "7.4kW EV Car Wall-Box Line",
      description: "Continuous 6 sq mm cable run, 40A RCBO & earthing verification.",
      minInr: 3800,
      maxInr: 7500,
      duration: "3–5 hours",
    },
  ],
  "House Wiring / Rewiring": [
    {
      id: "single-room",
      label: "Single Room or Kitchen Rewiring",
      description: "Fresh FRLS copper wiring with modular switchboard.",
      minInr: 5500,
      maxInr: 11000,
      duration: "1–2 days",
    },
    {
      id: "2bhk-rewire",
      label: "2BHK Full Rewiring (Labour)",
      description: "Separate lighting, 16A power, AC circuits & continuous earthing.",
      minInr: 18000,
      maxInr: 28000,
      duration: "3–4 days",
    },
    {
      id: "3bhk-rewire",
      label: "3BHK / Duplex Full Wiring (Labour)",
      description: "Complete multi-circuit FRLS wiring, 3-phase DB & modular plates.",
      minInr: 26000,
      maxInr: 42000,
      duration: "4–6 days",
    },
  ],
};
