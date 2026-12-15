export type ProjectCategory =
  | "All"
  | "DB Upgrades"
  | "House Wiring"
  | "EV & Inverter"
  | "Commercial";

export interface ProjectCase {
  id: string;
  category: Exclude<ProjectCategory, "All">;
  title: string;
  locality: string;
  gearUsed: string;
  duration: string;
  problem: string;
  action: string;
  result: string;
  beforeLabel: string;
  afterLabel: string;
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
    category: "DB Upgrades",
    title: "3-Phase Distribution Board & Surge Protection Upgrade",
    locality: "Suramangalam, 636005",
    gearUsed: "Schneider TPN DB + 30mA RCCB + SPD",
    duration: "5.5 Hours",
    problem:
      "The family's old open fuse board had tangled wires, overheating neutral links, and no shock-protection breaker.",
    action:
      "We installed a Schneider double-door 3-phase DB box with a 30mA RCCB, Type-2 surge protector, and balanced all room loads evenly across the three phases. Every circuit was neatly tied and labeled inside the door.",
    result:
      "Frequent breaker tripping stopped completely, and every room switch is now clearly marked for the family.",
    beforeLabel: "Messy Old Open Fuse Board",
    afterLabel: "Clean Labeled Schneider DB Panel",
    visualVariant: "db-upgrade",
  },
  {
    id: "fairlands-ev-7kw",
    category: "EV & Inverter",
    title: "7.4kW Home EV Charger & Dedicated Earthing",
    locality: "Fairlands, 636016",
    gearUsed: "Polycab 6 sq mm + Legrand 40A RCBO",
    duration: "3.5 Hours",
    problem:
      "A newly delivered electric car charger kept showing an 'Earthing Fault' error and could not charge safely from an extension cord.",
    action:
      "We ran a continuous 6 sq mm Polycab copper cable straight from the main board to the covered porch with zero joints. We added a dedicated 40A RCBO breaker and verified earth voltage under 1 volt.",
    result:
      "The charger passed its self-test immediately and now runs cool and reliably overnight.",
    beforeLabel: "Overheating Extension & Fault Error",
    afterLabel: "Dedicated 7.4kW RCBO Charger Line",
    visualVariant: "ev-inverter",
  },
  {
    id: "hasthampatti-rewiring",
    category: "House Wiring",
    title: "Full 3BHK Heritage Home Rewiring & Earthing",
    locality: "Hasthampatti, 636007",
    gearUsed: "Finolex FRLS Copper + Legrand Modular",
    duration: "4 Days",
    problem:
      "28-year-old wiring had brittle insulation, 2-pin sockets with no earthing, and lights running off the same line as the bedroom AC.",
    action:
      "Working room by room while the family lived inside, we pulled fresh Finolex FRLS copper wires with dedicated 4 sq mm lines for ACs and geysers. We also installed a continuous green earth wire and flush Legrand modular switchboards.",
    result:
      "All mild electric shocks on bathroom taps disappeared, and every room now has clean, safe power.",
    beforeLabel: "Brittle Old Wiring & No Earth",
    afterLabel: "Concealed FRLS Wiring & Modular Plates",
    visualVariant: "house-wiring",
  },
  {
    id: "meyyanur-inverter-segregation",
    category: "EV & Inverter",
    title: "Apartment Inverter Backup & Kitchen Load Separation",
    locality: "Meyyanur, 636004",
    gearUsed: "Polycab 2.5 sq mm + Havells Isolator",
    duration: "2.5 Hours",
    problem:
      "Every time power went out, the apartment's inverter beeped and shut off within seconds because the fridge and kitchen sockets were mixed into the backup line.",
    action:
      "We traced the apartment switchboards, moved the heavy kitchen and fridge outlets back onto the main supply, and dedicated the inverter line strictly to ceiling fans, LED lights, and the Wi-Fi router.",
    result:
      "The family now gets over 6 hours of quiet, trouble-free backup during power cuts.",
    beforeLabel: "Overloaded Inverter Circuit",
    afterLabel: "Clean Backup Circuit Separation",
    visualVariant: "ev-inverter",
  },
  {
    id: "shevapet-commercial-panel",
    category: "Commercial",
    title: "Wholesale Showroom 3-Phase MCCB & Lighting Panel",
    locality: "Shevapet, 636002",
    gearUsed: "L&T 100A MCCB + Signage Timer",
    duration: "6 Hours (Sunday)",
    problem:
      "A busy trading showroom was losing one phase during peak evening hours due to a charred main switch and unbalanced AC loads.",
    action:
      "We scheduled the shutdown on a Sunday, replaced the main switch with an L&T 100A MCCB, balanced floor loads across all three phases, and added an automatic timer for the outside signboard lights.",
    result:
      "Zero business hours were lost, and the showroom now runs cool without evening phase drops.",
    beforeLabel: "Overheating Main Shop Switch",
    afterLabel: "Balanced L&T MCCB Shop Panel",
    visualVariant: "commercial",
  },
];
