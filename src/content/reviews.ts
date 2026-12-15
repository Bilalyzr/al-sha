export interface CustomerReview {
  id: string;
  author: string;
  locality: string;
  serviceTag: string;
  rating: 5;
  quote: string;
}

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev-suramangalam",
    author: "Karthik Sundaram",
    locality: "Suramangalam (636005)",
    serviceTag: "DB Panel Upgrade",
    rating: 5,
    quote:
      "Althaf replaced our messy old fuse board with a clean Schneider DB box and 30mA RCCB. Every room switch is now clearly labeled, and our frequent breaker tripping stopped completely.",
  },
  {
    id: "rev-fairlands",
    author: "Dr. Meenakshi R.",
    locality: "Fairlands (636016)",
    serviceTag: "EV Charger & Earthing",
    rating: 5,
    quote:
      "Our new 7.4kW EV charger kept showing an earthing fault and would not start. Althaf traced the problem within 20 minutes, ran a clean dedicated line from the main board, and tested everything in front of us.",
  },
  {
    id: "rev-meyyanur",
    author: "Senthil Kumar",
    locality: "Meyyanur & Five Roads",
    serviceTag: "Inverter & 3-Phase",
    rating: 5,
    quote:
      "Our inverter used to trip whenever the power went out because heavy plugs were mixed into the backup line. Althaf separated the circuits neatly and also balanced our shop's 3-phase load on a Sunday.",
  },
];
