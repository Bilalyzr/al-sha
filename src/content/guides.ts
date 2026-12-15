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
    tag: "Safety Guide",
    title: "Why Your RCCB Keeps Tripping During Salem Rains (And What Not to Bypass)",
    readTime: "4 min read",
    summary:
      "Learn why your main safety switch trips in wet weather, the 4 most common leakage spots in Salem homes, and how to find the faulty circuit safely.",
    relatedServiceSlug: "electrical-repairs-troubleshooting",
    relatedServiceLabel: "Book RCCB Fault Tracing",
    sections: [
      {
        heading: "What an RCCB Actually Does (In Plain Terms)",
        body: "Most homeowners know an MCB trips when there is a short circuit or too many appliances running. An RCCB (or ELCB) does a different, life-saving job: it constantly watches whether every unit of electricity going out on the live wire returns safely on the neutral wire. If even a tiny 30 milliamps leaks away into a damp wall, a wet motor wire, or a person's hand, the RCCB cuts power in milliseconds before anyone gets a dangerous shock.",
      },
      {
        heading: "The 4 Most Common Rainy-Season Culprits in Salem",
        body: "During heavy northeast monsoon showers or humid evenings in Salem, water easily finds tiny cracks in older outdoor wiring. In 9 out of 10 homes we inspect, the leak comes from one of these four places:",
        bullets: [
          "Outdoor compound wall gate lights, calling-bell switches, or garden sockets where rain seeps behind the cover",
          "Dampness inside terrace or sump borewell motor starter boxes",
          "Aging bathroom geyser heating elements that start leaking small current into the water tank",
          "Damp concealed wall pipes where old neutral and earth wires touch slightly",
        ],
      },
      {
        heading: "How to Isolate the Problem Safely Yourself",
        body: "Before calling an electrician, you can safely narrow down which area is causing the trip in two minutes. First, switch off all room MCBs inside your distribution board, reset the RCCB, and then turn the room MCBs back on one by one. Whichever MCB immediately trips the RCCB points directly to the affected circuit. Unplug any geyser, outdoor motor, or fridge on that line and see if it holds.",
      },
      {
        heading: "Why You Should Never Bypass the RCCB",
        body: "Sometimes an untrained worker will suggest disconnecting or bypassing the RCCB 'just until summer' so the power stays on. Never allow this. Bypassing your RCCB removes your home's shock protection—meaning a leaking geyser or wet appliance body can stay live without tripping. The right fix is always tracing and sealing the leaking wire or replacing the faulty appliance element.",
      },
    ],
  },
  {
    slug: "wire-gauge-mcb-sizing-for-ac-geyser",
    tag: "Wiring Guide",
    title: "Wire Gauge & MCB Sizing for 1.5 Ton ACs, Geysers & Kitchens in Tamil Nadu",
    readTime: "5 min read",
    summary:
      "A clear, practical reference for Salem homeowners buying Polycab or Finolex wires and matching MCB ratings for lights, sockets, ACs, and water heaters.",
    relatedServiceSlug: "house-wiring-rewiring",
    relatedServiceLabel: "Explore House Wiring Specs",
    sections: [
      {
        heading: "Why Matching Wire Thickness and MCB Size Matters",
        body: "Every electrical wire can carry only a certain amount of current before it starts getting hot inside your wall. An MCB breaker's job is to trip before the wire gets too hot. When someone puts a big 32A MCB on a thin 1.5 sq mm wire because the smaller breaker 'kept tripping,' the wire melts behind the plaster while the oversized breaker stays switched on—creating a serious fire risk.",
      },
      {
        heading: "Recommended Wire Thickness & MCB Chart for Homes",
        body: "When building or rewiring a home in Salem, keeping these standard sizes ensures cool, trouble-free operation even during peak April and May afternoon heat:",
        bullets: [
          "Ceiling fans & LED lights: 1.5 sq mm FRLS copper wire paired with a 6A or 10A MCB",
          "Bedroom & living room 6A/16A general sockets: 2.5 sq mm FRLS copper wire paired with a 16A MCB",
          "1.5 Ton / 2.0 Ton Split AC or storage bathroom geyser: Dedicated 4.0 sq mm FRLS copper wire paired with a 20A or 25A MCB and a double-pole switch",
          "Kitchen heavy points (microwave, OTG, mixer, induction): 4.0 sq mm FRLS copper wire on its own dedicated kitchen power circuit",
          "Main incoming line from TANGEDCO meter to DB box: 6.0 sq mm or 10.0 sq mm copper depending on single-phase vs. 3-phase sanctioned load",
        ],
      },
      {
        heading: "Why ACs and Geysers Need Dedicated Lines",
        body: "Never tap a new split AC or instant water heater off an existing bedroom light switch or shared room socket. An AC runs continuously for 6 to 10 hours at night; sharing that wire with ceiling lights and phone chargers heats up the junction box and slowly blackens the switches.",
      },
      {
        heading: "How to Check You Are Buying Genuine Cable",
        body: "Always buy sealed coils from authorized dealers for trusted brands like Polycab or Finolex, and look for FRLS (Flame Retardant Low Smoke) printing along the sheath. Counterfeit wires often look thick on the outside plastic jacket while using much thinner copper strands inside.",
      },
    ],
  },
  {
    slug: "home-ev-charger-installation-checklist-tamil-nadu",
    tag: "EV Charging",
    title: "Home EV Charger Installation Checklist for Salem Homeowners",
    readTime: "4 min read",
    summary:
      "Everything to check before mounting a scooter or 7.4kW car charger at home: earthing voltage, cable thickness, breaker protection, and parking safety.",
    relatedServiceSlug: "ev-charger-installation",
    relatedServiceLabel: "Book EV Charger Site Check",
    sections: [
      {
        heading: "1. Test Your Home Earthing First",
        body: "Whether you ride an Ather or Ola scooter or drive a Tata, MG, or Mahindra EV, almost every modern charger tests your home's earthing automatically before it starts charging. If your house has no earth wire, or if the voltage between Neutral and Earth is higher than 2 to 3 volts, the charger will blink red and refuse to deliver power. Checking and strengthening your earthing first saves hours of frustration.",
      },
      {
        heading: "2. Use One Continuous Cable With Zero Joints",
        body: "Unlike a toaster or mixer that runs for three minutes, an EV car charger pulls steady high current for 5 to 8 hours straight overnight. Taping or joining cables inside a porch box creates a weak spot that heats up over time. Always run one continuous cable straight from your main DB or meter board to the parking bay:",
        bullets: [
          "Electric scooters & 3.3kW portable car chargers: Minimum 4.0 sq mm FRLS copper wire with a 20A/25A RCBO",
          "7.4kW AC wall-box car chargers: Minimum 6.0 sq mm FRLS copper wire (or 10.0 sq mm if the parking spot is more than 25 meters away) with a 40A RCBO",
          "Covered or open porch parking: Weatherproof IP65 enclosure with lockable cover and sealed cable entry",
        ],
      },
      {
        heading: "3. Protect With a Dedicated RCBO Switch",
        body: "Instead of relying on an ordinary MCB alone, install a dedicated 30mA RCBO (combined overload + earth-leakage breaker) specifically for the EV parking point. That way, if rain splashes onto the charging port or a cable gets damaged, only the charger line trips safely without plunging the whole house into darkness.",
      },
      {
        heading: "4. Check Your Sanctioned TANGEDCO Load",
        body: "For a 16A scooter charger or 3.3kW car charger, most Salem homes with a standard connection have enough capacity. However, if you plan to install a 7.4kW fast wall-box while also running multiple ACs and a borewell motor at night, having an electrician check your main meter capacity and phase balance helps prevent main fuse blowouts.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
