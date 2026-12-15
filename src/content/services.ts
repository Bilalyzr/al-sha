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
  cardLine: string;
  summary: string;
  introParagraphs: [string, string];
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
    tag: "Fault Repair",
    title: "Electrical Repairs & Troubleshooting",
    shortTitle: "Repairs & Fault Troubleshooting",
    cardLine:
      "Fast, accurate fault finding for tripping MCBs, burnt plug sockets, flickering lights, and sudden power loss at home or in your shop.",
    summary:
      "Accurate fault tracing and lasting repairs for tripping breakers, burnt sockets, and sudden power issues.",
    introParagraphs: [
      "When a breaker keeps tripping or a kitchen socket smells hot, simply resetting the switch or taping a loose wire only hides the danger. We test each line step by step with proper meters to find the real cause—whether it is a loose terminal, moisture in an outdoor box, or an overloaded circuit.",
      "Every repair is finished cleanly using genuine branded switches, sockets, and proper copper connections so the same fault does not come back a week later.",
    ],
    startingRate: "₹350",
    rateUnit: "onwards (₹250 visit fee waived on repair)",
    specHighlights: [
      "Step-by-step fault tracing with digital meters",
      "Safe replacement of burnt AC, geyser & kitchen sockets",
      "Earthing and phase fault correction",
    ],
    symptomsSolved: [
      "MCB or RCCB trips repeatedly when the AC and geyser run together",
      "Burning smell, spark, or heat marks around a 16A kitchen or geyser socket",
      "Mild electric shock when touching a fridge, washing machine, or bathroom tap",
      "Flickering lights or sudden voltage drop in one room or floor",
      "Power gone in half the house due to a loose neutral or main isolator fault",
    ],
    executionChecklist: [
      "Listen to what happened and inspect the main DB box and affected switchboards",
      "Test voltage, earthing, and leakage on each circuit using a multimeter and clamp meter",
      "Explain the exact problem and confirm the repair cost with you before starting",
      "Replace damaged sockets, wires, or breakers using genuine Polycab, Legrand, or Havells parts",
      "Test the repaired line under load and verify the 30mA safety breaker trips properly",
    ],
    safetyStandards: [
      "Never bypass a tripping RCCB safety breaker just to keep the power on",
      "Properly trim oxidized copper and tighten every screw terminal firmly",
      "Use correct copper wire thickness and matching breaker ratings for heavy appliances",
      "Check socket polarity and earthing continuity before handing back",
    ],
    brandsSupported: ["Havells", "Legrand", "Schneider Electric", "Polycab", "L&T Switchgear"],
    whatsappMessage:
      "Hi Althaf, I need help with an electrical fault in Salem. Here is what is happening: ",
    faqs: [
      {
        question: "Why does my main safety switch (RCCB) keep tripping even when appliances are off?",
        answer:
          "An RCCB trips when current leaks to earth—often from rainwater entering an outdoor gate light, dampness inside a wall box, or an aging geyser heating element. We isolate each circuit one by one to find the exact leaking line without guesswork.",
      },
      {
        question: "How does the ₹250 inspection charge work?",
        answer:
          "If you only want us to visit and diagnose the fault, the inspection fee is ₹250. If you go ahead with the repair on the spot, the ₹250 fee is 100% waived.",
      },
      {
        question: "Can you replace just one melted AC or mixer socket safely?",
        answer:
          "Yes. We also inspect the wire and MCB behind that socket, because a melted socket is usually caused by a loose screw or undersized wire that needs fixing at the same time.",
      },
      {
        question: "Can I buy my own replacement switch or socket?",
        answer:
          "Of course. We are happy to install branded switches or breakers you purchase yourself, or we can bring sealed genuine parts and share the exact bill.",
      },
    ],
  },
  {
    slug: "house-wiring-rewiring",
    index: "02",
    tag: "House Wiring",
    title: "House Wiring & Rewiring",
    shortTitle: "House Wiring & Rewiring",
    cardLine:
      "Safe concealed wiring for new construction and complete rewiring for older Salem homes with proper earthing and separate AC circuits.",
    summary:
      "Complete new-home concealed wiring and safe rewiring for older residences across Salem.",
    introParagraphs: [
      "Good house wiring is hidden behind plaster for decades, so getting wire thickness, circuit separation, and earthing right the first time protects both your family and expensive appliances. We plan separate lines for lights, general sockets, kitchens, and ACs so no single wire is ever overloaded.",
      "For older Salem homes with brittle wiring or missing earth lines, we rewire room by room cleanly—keeping dust and disruption minimal if your family is living inside.",
    ],
    startingRate: "₹1,800",
    rateUnit: "per point / custom room or full-home quote",
    specHighlights: [
      "Genuine FRLS fire-retardant copper wiring",
      "Separate dedicated lines for ACs, geysers & kitchen appliances",
      "Continuous green earthing wire to every 3-pin socket",
    ],
    symptomsSolved: [
      "Old, brittle wiring that heats up or cracks behind switchboards",
      "2-pin sockets or older rooms with no green earthing wire for safety",
      "Lights dimming whenever the water pump, fridge, or AC turns on",
      "New house construction, first-floor extension, or modular kitchen remodel",
      "Loose, sparking wooden or legacy switchboards needing a clean modular upgrade",
    ],
    executionChecklist: [
      "Walk through every room with you to mark switch, fan, AC, TV, and kitchen socket points",
      "Lay heavy-gauge PVC conduits cleanly with smooth bends for easy future wire pulling",
      "Pull genuine Polycab or Finolex FRLS copper wires with strict color coding",
      "Mount modular metal boxes level with the plaster and fit branded switch plates",
      "Test every single point for polarity, earthing, and insulation before handover",
    ],
    safetyStandards: [
      "Use 1.5 sq mm wire for lights/fans, 2.5 sq mm for room sockets, and 4 sq mm for ACs and geysers",
      "Run a continuous green earthing wire to every 3-pin socket and metal appliance point",
      "Keep lighting and heavy power circuits separate inside the distribution board",
      "Zero twisted tape joints hidden inside walls or junction boxes",
    ],
    brandsSupported: ["Polycab", "Finolex", "Legrand", "Havells", "Schneider Electric"],
    whatsappMessage:
      "Hi Althaf, I need a quote for house wiring / rewiring in Salem. Property details: ",
    faqs: [
      {
        question: "How do I know if my older house needs full rewiring?",
        answer:
          "If your home is over 20 years old, lacks a green earth wire, has warm switchboards, or runs lights and ACs off one shared circuit, rewiring is the safest long-term fix.",
      },
      {
        question: "Do you provide a material list so I can buy wires myself?",
        answer:
          "Yes. We give you an exact coil-by-coil and switch-plate list for Polycab, Finolex, or Legrand so you can buy directly from your preferred Salem dealer with zero guesswork.",
      },
      {
        question: "How long does rewiring a 2BHK or 3BHK home take?",
        answer:
          "A standard 2BHK rewiring typically takes 3 to 4 days, and a 3BHK takes 4 to 6 days depending on wall chasing and modular switch count.",
      },
      {
        question: "Is your wiring work covered by a warranty?",
        answer:
          "Yes. All wiring terminations and switchboard installations carry our 60-day written workmanship warranty, alongside the manufacturer warranty on branded cables and switches.",
      },
    ],
  },
  {
    slug: "db-panel-upgrades",
    index: "03",
    tag: "DB & Panels",
    title: "DB & Panel Upgrades",
    shortTitle: "DB & Panel Upgrades",
    cardLine:
      "Neatly dressed MCB, RCCB, and surge-protected distribution boards with balanced 3-phase loads and clear room labels.",
    summary:
      "Safe, neatly organized distribution boards with shock protection, surge safety, and clear labeling.",
    introParagraphs: [
      "Your distribution board (DB box) is the control center of your home's electrical safety. Many older Salem homes still rely on exposed porcelain fuse carriers or messy breaker boxes where wires are crammed together without a 30mA RCCB shock-protection switch.",
      "We replace cluttered panels with clean double-door metal enclosures from Schneider, Legrand, or Havells—neatly dressing every wire, balancing 3-phase loads, and labeling every switch so anyone in your family knows which breaker controls which room.",
    ],
    startingRate: "₹2,400",
    rateUnit: "labour onwards (single-phase & 3-phase TPN)",
    specHighlights: [
      "30mA RCCB / RCBO shock & earth-leakage protection",
      "Even 3-phase load balancing across R, Y, and B phases",
      "Printed room-by-room circuit labels inside the door",
    ],
    symptomsSolved: [
      "Tangled, unlabeled main board with loose wires or burnt fuse carriers",
      "No 30mA RCCB protection against electric shock and earth-leakage fires",
      "One phase overloading and blowing the main TANGEDCO fuse repeatedly",
      "Voltage spikes damaging TVs, refrigerators, or inverter AC boards",
      "Panel door missing or breakers heating up during peak summer afternoons",
    ],
    executionChecklist: [
      "Check your connected appliances and measure current across each phase",
      "Mount a clean double-door metal DB box flush or neatly on the wall",
      "Install main isolator, 30mA RCCB (or RCBOs), surge protector (SPD), and right-sized MCBs",
      "Route and tie all neutral, earth, and phase wires neatly onto separate busbars",
      "Test RCCB trip response, tighten all terminals, and stick a clear circuit directory",
    ],
    safetyStandards: [
      "Include 30mA RCCB shock protection on all residential circuits",
      "Keep neutral and earth busbars completely separate and neatly terminated",
      "Match each MCB rating strictly to the thickness of the wire it protects",
      "Balance single-phase rooms evenly on 3-phase connections",
    ],
    brandsSupported: ["Schneider Electric", "Legrand", "L&T Switchgear", "Havells"],
    whatsappMessage:
      "Hi Althaf, I want to upgrade my DB distribution box in Salem. Sending a photo here: ",
    faqs: [
      {
        question: "What is the difference between an MCB and an RCCB?",
        answer:
          "An MCB protects your wires when there is a short circuit or too much load. A 30mA RCCB protects people—it cuts power in milliseconds if electricity leaks through water, a faulty appliance, or human touch.",
      },
      {
        question: "Do I really need a Surge Protection Device (SPD) in Salem?",
        answer:
          "If your area has overhead power lines or frequent summer/monsoon voltage spikes, a Type-2 SPD helps protect expensive inverter ACs, smart TVs, and fridges from sudden surges.",
      },
      {
        question: "How long will the power be off during a DB upgrade?",
        answer:
          "For a standard single-phase DB replacement, power is off for about 3 to 4 hours. A larger 3-phase TPN panel upgrade usually takes 5 to 7 hours.",
      },
      {
        question: "Will every breaker be labeled clearly afterward?",
        answer:
          "Yes. We trace every circuit and place a neat printed label strip inside the DB door so you never have to guess which switch belongs to the kitchen, AC, or motor.",
      },
    ],
  },
  {
    slug: "inverter-ups-generator-wiring",
    index: "04",
    tag: "Backup Power",
    title: "Inverter, UPS & Generator Wiring",
    shortTitle: "Inverter, UPS & Generator",
    cardLine:
      "Clean home inverter and generator changeover wiring that powers essential lights and fans safely without overloading.",
    summary:
      "Safe inverter, UPS, and changeover wiring with dedicated backup circuits and zero back-feed risk.",
    introParagraphs: [
      "An inverter setup should keep your lights, ceiling fans, and Wi-Fi running smoothly during a power cut without tripping every time someone turns on a kitchen plug. Poorly wired inverters often accidentally feed heavy appliances like geysers or fridges, draining the battery fast or tripping on overload.",
      "We wire a clean, dedicated inverter line to the exact points you want backed up, and install proper changeover switches for generators so power never feeds back into the outside utility line.",
    ],
    startingRate: "₹1,200",
    rateUnit: "onwards (inverter setup & circuit separation)",
    specHighlights: [
      "Clean separation of backup lights/fans from heavy AC & geyser loads",
      "Safe manual or automatic generator changeover switches",
      "Neat battery lead routing with proper ventilation",
    ],
    symptomsSolved: [
      "Inverter beeping or tripping on overload as soon as the power goes out",
      "Fridge, geyser, or iron box accidentally running on inverter backup",
      "Flickering lights or humming ceiling fans during power changeover",
      "Unsafe double-pin plug cords used to back-feed house wiring",
      "New inverter/battery unit or shop generator needing clean DB integration",
    ],
    executionChecklist: [
      "Decide with you which rooms, lights, fans, and Wi-Fi points should stay on backup",
      "Route a dedicated inverter phase wire cleanly through existing conduits where possible",
      "Disconnect heavy appliances (AC, geyser, borewell motor) from the backup line",
      "Connect the inverter or changeover switch with proper earthing and secure terminals",
      "Switch off mains power to test a smooth, flicker-free changeover",
    ],
    safetyStandards: [
      "Zero back-feed into the TANGEDCO meter or street line during outages",
      "Proper neutral referencing to prevent mild shock or floating voltage on backup",
      "Clean battery terminal tightening to prevent corrosion and heat",
      "Clear marking on switchboards showing which sockets are on inverter backup",
    ],
    brandsSupported: ["Polycab", "Finolex", "Havells", "Schneider Electric", "L&T Switchgear"],
    whatsappMessage:
      "Hi Althaf, I need inverter / UPS / changeover wiring in Salem. Details: ",
    faqs: [
      {
        question: "Why does my inverter trip immediately when TANGEDCO power goes off?",
        answer:
          "Usually a heavy appliance like a fridge, geyser, or water pump was accidentally left on the inverter line, or the battery connections have corroded. We separate heavy loads so only essential points run on backup.",
      },
      {
        question: "Can you wire an inverter in an already-finished house without breaking walls?",
        answer:
          "Yes, in most modern homes we pull the dedicated inverter wire neatly through the existing concealed PVC pipes from your DB box to your room switchboards.",
      },
      {
        question: "Do you supply inverters and batteries too?",
        answer:
          "We focus on safe wiring, changeover installation, and setup—you can buy any inverter brand (Luminous, Microtek, Exide, Amaron) and we will wire it properly.",
      },
      {
        question: "How long does standard inverter wiring take?",
        answer:
          "Most single-floor home inverter setups are completed and tested within 2 to 3 hours.",
      },
    ],
  },
  {
    slug: "ev-charger-installation",
    index: "05",
    tag: "EV Charging",
    title: "EV Charger Installation",
    shortTitle: "EV Charger Installation",
    cardLine:
      "Dedicated 16A scooter sockets and 7.4kW car wall-box lines installed from your main panel with tested earthing.",
    summary:
      "Safe, dedicated EV charging points for electric scooters and cars with tested home earthing.",
    introParagraphs: [
      "Electric vehicles pull steady high power for 4 to 8 hours overnight, which is why ordinary extension cords or porch light sockets quickly overheat and melt. Most EV chargers also refuse to start if your home earthing is weak.",
      "We run a continuous, joint-free copper cable straight from your main DB or meter board to your parking spot, add a dedicated RCBO safety breaker, and verify your earthing voltage so your Ather, Ola, Tata, or MG charger works reliably every night.",
    ],
    startingRate: "₹2,200",
    rateUnit: "onwards (16A point) / custom 7.4kW cable run",
    specHighlights: [
      "Continuous joint-free copper cable from main DB to parking bay",
      "Weatherproof IP65 outdoor socket or wall-box mounting",
      "Earthing voltage tested (< 2V) for charger safety compliance",
    ],
    symptomsSolved: [
      "EV car or scooter charger blinking red with an 'Earthing Fault' error",
      "Extension cord or plug top heating up during overnight charging",
      "Covered porch or apartment stilt parking needing a lockable IP65 16A box",
      "New 3.3kW or 7.4kW home EV charger needing a dedicated heavy line",
      "Uncertainty whether your current home connection can handle a 7.4kW charger",
    ],
    executionChecklist: [
      "Inspect your main meter/DB spare capacity and measure Neutral-to-Earth voltage",
      "Run a continuous 4 sq mm (scooter/3.3kW) or 6 sq mm (7.4kW) cable to the parking bay",
      "Install a dedicated MCB and 30mA RCBO protection switch for the charger line",
      "Mount the weatherproof socket box or OEM wall-box charger securely on the wall/pillar",
      "Plug in and test live vehicle charging and terminal temperature before leaving",
    ],
    safetyStandards: [
      "Zero cable joints anywhere along the run from the DB to the parking spot",
      "Verify Neutral-to-Earth voltage is safe (< 2V) so EVSE self-tests pass",
      "Use weatherproof IP65 enclosures for open or semi-covered parking areas",
      "Size breaker and copper cable strictly for continuous overnight load",
    ],
    brandsSupported: ["Polycab", "Finolex", "Schneider Electric", "Legrand", "L&T Switchgear"],
    whatsappMessage:
      "Hi Althaf, I need an EV charger installation quote in Salem. Vehicle/Charger model: ",
    faqs: [
      {
        question: "Why does my Ather, Ola, or Tata EV charger show an Earthing Error?",
        answer:
          "EV chargers automatically check your home earthing before turning on power. If the earth wire is missing, loose, or showing more than 2–3 volts between neutral and earth, the charger blocks charging. We test and fix the earthing.",
      },
      {
        question: "Can I just plug my EV charger into an existing 16A parking socket?",
        answer:
          "Only if that socket has a dedicated wire from the DB and proper earthing. Many porch sockets share thin lighting wires that overheat during 6-hour overnight charging.",
      },
      {
        question: "What wire thickness do you use for a 7.4kW car charger?",
        answer:
          "A 7.4kW charger draws around 32A continuously, so we run a dedicated 6 sq mm copper cable (or 10 sq mm for longer distances over 25 meters) with a 40A RCBO.",
      },
      {
        question: "Can you install a lockable box in apartment stilt parking?",
        answer:
          "Yes. We install neat weatherproof lockable IP65 enclosures with clean PVC conduit routing from your apartment meter.",
      },
    ],
  },
  {
    slug: "lighting-appliance-points",
    index: "06",
    tag: "Lighting & Points",
    title: "Lighting & Appliance Points",
    shortTitle: "Lighting & Appliance Points",
    cardLine:
      "Neat installation of false-ceiling LEDs, BLDC fans, 20A/25A AC power points, geysers, and outdoor lights.",
    summary:
      "Clean installation of indoor/outdoor lighting, ceiling fans, AC power points, and geyser switches.",
    introParagraphs: [
      "Adding a new split AC, instant water heater, or kitchen chimney requires more than just screwing a plug onto the wall—heavy appliances need dedicated double-pole switches and properly sized wiring so they do not trip or scorch your modular plates.",
      "We also handle false-ceiling LED profiles, COB spotlights, BLDC ceiling fans, and weatherproof outdoor gate or terrace lights with clean, level alignment.",
    ],
    startingRate: "₹450",
    rateUnit: "onwards per fixture / heavy appliance point",
    specHighlights: [
      "20A / 25A metal-clad or modular AC & geyser power points",
      "False-ceiling COB lights, cove strips & LED driver placement",
      "BLDC fan, exhaust & outdoor security light mounting",
    ],
    symptomsSolved: [
      "New 1.5 Ton or 2 Ton split AC needing a safe 25A starter or socket point",
      "Bathroom geyser switch melting or sparking when switched on",
      "False-ceiling LED strip lights flickering due to overheated drivers",
      "Wobbling ceiling fans or humming old-style fan regulators",
      "Dark gate, driveway, or terrace needing neat weatherproof lighting",
    ],
    executionChecklist: [
      "Confirm exact mounting height and switch location with you before drilling",
      "Use proper wall plugs and safety hooks for ceiling fans and heavy fixtures",
      "Place LED strip drivers near accessible ceiling cutouts for easy future servicing",
      "Install dedicated double-pole switches for geysers and outdoor water pumps",
      "Test every switch, dimmer, and appliance point cleanly before wrap-up",
    ],
    safetyStandards: [
      "Use double-pole isolation on wet-area appliances like geysers and pumps",
      "Avoid sealing LED drivers inside hot, unventilated gypsum pockets",
      "Seal outdoor light connections against Salem monsoon rain",
      "Match plug and switch ratings to each appliance's power draw",
    ],
    brandsSupported: ["Havells", "Legrand", "Polycab", "Schneider Electric"],
    whatsappMessage:
      "Hi Althaf, I need lighting / fan / AC / geyser point work in Salem. Details: ",
    faqs: [
      {
        question: "Why do false-ceiling LED strip lights start flickering after a few months?",
        answer:
          "Usually the LED driver (power supply) was either undersized or trapped in a sealed ceiling cavity where heat could not escape. We size drivers properly and place them where they stay cool and accessible.",
      },
      {
        question: "Do you install AC starter boxes for 1.5 Ton and 2 Ton inverter ACs?",
        answer:
          "Yes. We install 20A/25A modular DP switches or metal-clad AC starter units, and check that the wire feeding it is thick enough (4 sq mm) for continuous summer use.",
      },
      {
        question: "Can you replace old noisy fan regulators with stepped modular ones?",
        answer:
          "Yes, we swap old humming regulators for smooth stepped modular regulators that also work properly with modern BLDC ceiling fans.",
      },
      {
        question: "Is there a minimum charge for installing just 1 or 2 fans or lights?",
        answer:
          "Small fixture visits start at ₹350–₹450 depending on the item, with the ₹250 inspection fee waived once work proceeds.",
      },
    ],
  },
  {
    slug: "commercial-electrical-amc",
    index: "07",
    tag: "Commercial & AMC",
    title: "Commercial Electrical & AMC",
    shortTitle: "Commercial Electrical & AMC",
    cardLine:
      "3-phase panel balancing, showroom lighting, office UPS lines, and preventative upkeep for Salem shops, clinics, and workshops.",
    summary:
      "Reliable 3-phase electrical work and scheduled preventative maintenance for Salem businesses.",
    introParagraphs: [
      "For a clinic, retail showroom, or wholesale shop in Salem, a sudden phase failure or overheating main switch during business hours costs both customers and equipment. Many commercial shops grow over time by adding extra ACs, billing PCs, and display lights without rebalancing their 3-phase panel.",
      "We balance your R-Y-B phase loads, service main MCCB panels, set up timer-controlled signage lighting, and offer scheduled maintenance checks—including Sunday or after-hours work so your business never has to close.",
    ],
    startingRate: "₹3,500",
    rateUnit: "onwards (commercial visit / AMC plan)",
    specHighlights: [
      "3-phase R-Y-B load balancing & MCCB panel servicing",
      "Showroom display lighting & automatic signage timers",
      "After-hours / Sunday work to avoid business downtime",
    ],
    symptomsSolved: [
      "One phase dropping or main fuse blowing during busy evening hours",
      "Main commercial switchboard running hot or humming under AC load",
      "Billing counter UPS rebooting when heavy shop equipment starts",
      "Showroom display or signboard lights needing automated timer control",
      "Clinics, offices, and godowns wanting one reliable specialist on call",
    ],
    executionChecklist: [
      "Measure current on all three phases during normal operating load",
      "Shift unbalanced branch circuits so all three phases share load evenly",
      "Inspect and tighten main MCCB, busbar joints, and starter contactors",
      "Label all commercial sub-DB circuits clearly for your staff",
      "Provide a clear written summary of readings and any parts replaced",
    ],
    safetyStandards: [
      "Follow strict power-off lockout discipline during panel servicing",
      "Verify high-ampere cable lugs and busbar bolts are properly tightened",
      "Ensure 30mA/100mA RCCB protection on staff and customer-facing sockets",
      "Separate sensitive billing/clinic UPS lines from heavy motor circuits",
    ],
    brandsSupported: ["L&T Switchgear", "Schneider Electric", "Legrand", "Havells", "Polycab"],
    whatsappMessage:
      "Hi Althaf, I want to discuss commercial electrical work / AMC in Salem. Business type: ",
    faqs: [
      {
        question: "Can you do panel upgrades on a Sunday or after closing hours?",
        answer:
          "Yes. For shops, clinics, and offices in Fairlands, Five Roads, and Shevapet, we schedule main panel shutdowns after hours or on Sundays so your daily operations are unaffected.",
      },
      {
        question: "What is included in an Annual Maintenance Contract (AMC)?",
        answer:
          "Quarterly inspection of your main and sub-DB panels, terminal tightening, phase load balancing, RCCB safety testing, lighting upkeep, and priority same-day fault support.",
      },
      {
        question: "Do you work on textile workshops and wholesale godowns?",
        answer:
          "Yes, we handle 3-phase motor starters, high-bay LED godown lighting, and main distribution panels across Shevapet, Arisipalayam, and surrounding industrial belts.",
      },
      {
        question: "How is commercial pricing calculated?",
        answer:
          "After a quick site walk-through, we provide a clear written quote for one-time panel/wiring work or a simple quarterly/annual AMC fee.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
