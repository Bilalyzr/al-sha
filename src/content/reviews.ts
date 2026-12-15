export interface CustomerReview {
  id: string;
  author: string;
  locality: string;
  serviceTag: string;
  rating: 5;
  quote: string;
  dateLabel: string;
}

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev-suramangalam",
    author: "Karthik Sundaram",
    locality: "Suramangalam (636005)",
    serviceTag: "DB Panel Upgrade",
    rating: 5,
    quote:
      "Althaf replaced our old tangled fuse board with a Schneider double-door DB and 30mA RCCB. Every room circuit is now neatly labeled and our frequent tripping stopped completely.",
    dateLabel: "Verified Salem Homeowner",
  },
  {
    id: "rev-fairlands",
    author: "Dr. Meenakshi R.",
    locality: "Fairlands (636016)",
    serviceTag: "EV Charger & Earthing",
    rating: 5,
    quote:
      "Our 7.4kW EV charger kept showing an earthing fault. Althaf traced the neutral-earth issue within 20 minutes, ran a clean 6 sq.mm dedicated line, and tested the voltage in front of us.",
    dateLabel: "Verified Salem Homeowner",
  },
  {
    id: "rev-meyyanur",
    author: "Senthil Kumar",
    locality: "Meyyanur & Five Roads",
    serviceTag: "Commercial 3-Phase",
    rating: 5,
    quote:
      "No middlemen or random helpers. Direct coordination with Althaf saved our showroom from evening phase drops. Clean L&T MCCB work completed on a Sunday without interrupting business.",
    dateLabel: "Verified Commercial Client",
  },
];
