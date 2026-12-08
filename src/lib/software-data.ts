export type ToolSlug =
  | "enquiry-watchdog"
  | "invoice-nudger"
  | "review-report"
  | "missed-call-textback"
  | "micro-crm"
  | "monday-email";

export type SoftwareTool = {
  slug: ToolSlug;
  name: string;
  pitch: string;
  audience: string;
  priceFrom: number;
  demoIntro: string;
  icon: "inbox" | "pound" | "star" | "phone" | "people" | "mail";
};

export const softwareTools: SoftwareTool[] = [
  {
    slug: "enquiry-watchdog",
    name: "Enquiry watchdog",
    pitch:
      "One inbox for every enquiry, with a nudge when someone has been left waiting 12 hours.",
    audience:
      "Plumbers, electricians, builders and anyone who gets enquiries from email, Facebook and Google.",
    priceFrom: 9,
    demoIntro:
      "See enquiries from email, your web form, Facebook and Google in one place. Anything unanswered for 12+ hours turns red.",
    icon: "inbox",
  },
  {
    slug: "invoice-nudger",
    name: "Invoice and payment nudger",
    pitch:
      "Spot finished jobs you haven't invoiced, then send polite reminders until you're paid.",
    audience:
      "Builders, decorators, landscapers and other tradespeople who invoice after the job.",
    priceFrom: 9,
    demoIntro:
      "Pick a finished job, create the invoice, then watch polite reminders go out on day 3, 7 and 14. You can edit the wording.",
    icon: "pound",
  },
  {
    slug: "review-report",
    name: "Google review report",
    pitch:
      "A monthly email of your new Google reviews, with a suggested reply under each one.",
    audience:
      "Cafes, salons, dog groomers and shops that rely on local reviews.",
    priceFrom: 7,
    demoIntro:
      "Preview a monthly review email. Edit each suggested reply and approve it. The replies here are pre-written examples, not live AI.",
    icon: "star",
  },
  {
    slug: "missed-call-textback",
    name: "Missed-call text-back",
    pitch:
      "When you miss a call, the caller gets a friendly text straight away. After the job, they get a review request.",
    audience:
      "Anyone who is up a ladder, under a sink or with a client when the phone rings.",
    priceFrom: 12,
    demoIntro:
      "Simulate a missed call, see the automatic text and the conversation, then send a review request once the job is done.",
    icon: "phone",
  },
  {
    slug: "micro-crm",
    name: "One-trade micro-CRM",
    pitch:
      "Customers, appointments, notes and repeat-booking reminders, set up for your trade and nothing else.",
    audience:
      "Dog groomers, plumbers, hairdressers and other one-person or small-team businesses.",
    priceFrom: 15,
    demoIntro:
      "Switch between a dog groomer, a plumber and a hair salon to see customers, appointments, notes and repeat-booking reminders.",
    icon: "people",
  },
  {
    slug: "monday-email",
    name: "Monday what-changed email",
    pitch:
      "A short email every Monday: sales, bookings, reviews and overdue invoices compared with last week.",
    audience:
      "Owners who want a quick picture of the business without opening five apps.",
    priceFrom: 5,
    demoIntro:
      "Preview the weekly email for two example businesses, and switch sections on and off to see how it changes.",
    icon: "mail",
  },
];

export const toolSlugs = softwareTools.map((t) => t.slug) as ToolSlug[];

export function getTool(slug: string): SoftwareTool | undefined {
  return softwareTools.find((t) => t.slug === slug);
}

export function expectedPrice(tool: SoftwareTool): string {
  return `from £${tool.priceFrom}/month`;
}

export const priceBands = [
  { value: "under-5", label: "Under £5" },
  { value: "5-10", label: "£5-10" },
  { value: "10-20", label: "£10-20" },
  { value: "20-plus", label: "£20+" },
] as const;

export type PriceBand = (typeof priceBands)[number]["value"];

export const priceBandValues = priceBands.map((p) => p.value) as PriceBand[];

export const consentText = "Future Avenue can contact me about this software";

export const tradeSuggestions = [
  "Plumber",
  "Electrician",
  "Builder",
  "Hair salon",
  "Barber",
  "Beauty salon",
  "Cafe",
  "Dog groomer",
  "Decorator",
  "Gardener",
  "Cleaner",
  "Mechanic",
];
