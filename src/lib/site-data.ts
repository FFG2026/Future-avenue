export const site = {
  name: "Future Avenue Limited",
  shortName: "Future Avenue",
  tagline: "Experience the Freedom of the Open Road",
  description:
    "Van and car hire across Kent — flexible short and long-term rental, quality pre-owned vehicles, and simple finance, backed by a team that answers the phone.",
  email: "sales@futureavenueltd.co.uk",
  addressLines: ["No.9 Magazine B", "Ordnance Yard", "Upnor, Kent, ME2 4UY"],
  mapQuery: "Magazine B, Ordnance Yard, Upnor, Kent, ME2 4UY",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/new-inventory", label: "New Inventory" },
  { href: "/pre-owned", label: "Pre-Owned" },
  { href: "/financing", label: "Financing" },
  { href: "/software", label: "Software" },
  { href: "/contact", label: "Contact" },
];

export type VehicleCategory = {
  slug: string;
  name: string;
  blurb: string;
  examples: string[];
};

export const newVehicleCategories: VehicleCategory[] = [
  {
    slug: "small-car-derived-vans",
    name: "Car-Derived & Small Vans",
    blurb:
      "Nimble, easy to park and cheap to run — ideal for city driving, tradespeople and last-mile delivery work.",
    examples: ["Citroën Berlingo", "Peugeot Partner"],
  },
  {
    slug: "medium-panel-vans",
    name: "Medium Panel Vans",
    blurb:
      "The workhorse of most fleets — enough load space for a day's tools and stock without the bulk of a full-size van.",
    examples: ["Renault Trafic", "Volkswagen Crafter"],
  },
  {
    slug: "large-panel-vans",
    name: "Large Panel Vans",
    blurb:
      "Maximum volume and payload for house moves, bulky deliveries and larger crews on the road.",
    examples: ["Volkswagen Crafter", "Fiat Boxer"],
  },
  {
    slug: "electric-passenger",
    name: "Electric & Passenger Vehicles",
    blurb:
      "Lower running costs and zero tailpipe emissions for crew transport and eco-conscious fleets.",
    examples: ["Peugeot e-Traveller"],
  },
];

export const preOwnedHighlights: VehicleCategory[] = [
  {
    slug: "preowned-medium",
    name: "Pre-Owned Medium Vans",
    blurb:
      "Inspected, serviced and ready to work — a lower-cost route into a reliable van without new-vehicle lead times.",
    examples: ["Ford Transit Custom", "Renault Master"],
  },
  {
    slug: "preowned-large",
    name: "Pre-Owned Large Vans",
    blurb:
      "Higher-mileage, well-maintained large vans for buyers who need maximum space on a tighter budget.",
    examples: ["Volkswagen Crafter", "Ford Transit"],
  },
];

export const brandsWeWorkWith = [
  "Ford",
  "Volkswagen",
  "Renault",
  "Peugeot",
  "Citroën",
  "Fiat",
  "MAN",
  "MAXUS",
];

export const whyChooseUs = [
  {
    title: "Checked & Ready",
    description:
      "Every vehicle we put on the road is inspected and serviced before it reaches you.",
  },
  {
    title: "Flexible Terms",
    description:
      "Short-term hire for a single job or a long-term contract for your whole fleet — we fit the terms to the work.",
  },
  {
    title: "Delivery & Pick-Up",
    description:
      "We can bring the vehicle to you and collect it when you're done, minimising downtime.",
  },
  {
    title: "A Team That Answers",
    description:
      "Straightforward, responsive support from a local team who know the fleet inside out.",
  },
  {
    title: "Simple Booking",
    description:
      "Tell us what you need and we'll get you on the road with minimal paperwork.",
  },
];
