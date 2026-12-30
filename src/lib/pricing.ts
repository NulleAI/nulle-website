/**
 * Nulle's published prices, in US dollars.
 *
 * The pricing page, its structured data, the FAQ and /llms.txt all read
 * this file, so every place states the same numbers. These are standard
 * prices only: a discount is agreed with each client and shown as its
 * own line on their quote. This repository is public, so keep internal
 * figures (costs, minimums, hours) out of it.
 */

export type PriceUnit = "a month" | "a year" | "an hour";

export type PriceItem = {
  name: string;
  detail: string;
  price: number;
  unit?: PriceUnit;
};

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** $15,575 */
export function usd(amount: number): string {
  return dollars.format(amount);
}

/** $350 a month */
export function priceLabel(item: Pick<PriceItem, "price" | "unit">): string {
  return item.unit ? `${usd(item.price)} ${item.unit}` : usd(item.price);
}

export const websites: PriceItem[] = [
  {
    name: "Website starter",
    detail:
      "One landing page with a contact form, responsive layout, basic SEO, SSL, analytics, hosting setup and GitHub source",
    price: 1225,
  },
  {
    name: "Website standard",
    detail: "Up to 5 pages chosen with you, 3 homepage concepts and 2 revision rounds, plus everything in the starter",
    price: 3150,
  },
  { name: "Extra page", detail: "One more page in the approved design", price: 350 },
];

export type MobileKind = "thin" | "thick" | "hybrid" | "screen";

/** What each kind of app does, in the order the table lists them. */
export const mobileKinds: { id: MobileKind; name: string; detail: string }[] = [
  { id: "thin", name: "Thin client", detail: "Screens and data come from your backend, so it needs a connection" },
  { id: "thick", name: "Thick client", detail: "Works offline, with data encrypted on the device. No backend needed" },
  { id: "hybrid", name: "Hybrid", detail: "Works offline and syncs with your backend when it reconnects" },
  { id: "screen", name: "Extra screen", detail: "One more screen in the approved design" },
];

/** How an app is built. Each build prices every kind of app. */
export const mobileBuilds: {
  id: string;
  label: string;
  note: string;
  prices: Record<MobileKind, number>;
}[] = [
  {
    id: "native-one",
    label: "Native, one platform",
    note: "A native app for the App Store or Google Play.",
    prices: { thin: 15575, thick: 17500, hybrid: 21000, screen: 875 },
  },
  {
    id: "cross-platform",
    label: "Cross-platform",
    note: "One Flutter or React Native app, released to both stores.",
    prices: { thin: 18375, thick: 21000, hybrid: 24500, screen: 1050 },
  },
  {
    id: "native-both",
    label: "Native, both platforms",
    note: "Separate native apps for iOS and Android.",
    prices: { thin: 28000, thick: 31500, hybrid: 37625, screen: 1400 },
  },
];

export const mobileIncludes =
  "Every app includes mockups for up to 8 screens, 2 revision rounds, store listing assets, submission under your developer accounts, a privacy policy and GitHub source.";

export const desktop: PriceItem[] = [
  { name: "Desktop app, Tauri", detail: "Windows and macOS from one codebase", price: 24500 },
  { name: "Desktop app, native", detail: "Separate native apps for Windows (.NET) and macOS (Swift)", price: 37625 },
  { name: "Extra screen, Tauri", detail: "One more screen in the approved design", price: 1050 },
  { name: "Extra screen, native", detail: "One more screen in the approved design", price: 1400 },
];

export const backendCore: PriceItem = {
  name: "Backend core",
  detail:
    "Up to 10 API endpoints, a PostgreSQL database with daily backups, user accounts and sign-in, DigitalOcean setup and a security baseline",
  price: 6650,
};

export const backendAddOns: PriceItem[] = [
  {
    name: "Payment gateway (Stripe)",
    detail: "Hosted checkout, webhooks, refunds and a test-to-live cutover",
    price: 2275,
  },
  { name: "Content management", detail: "Headless CMS setup and content model", price: 1400 },
  { name: "Third-party integration", detail: "A connection to one external service", price: 1400 },
  { name: "Scheduled jobs", detail: "Up to 3 recurring jobs", price: 1050 },
  { name: "Push notifications", detail: "One provider, up to 5 message types", price: 1050 },
  { name: "Security review", detail: "Dependency and code scan with written findings", price: 1050 },
  { name: "Logging and monitoring (Better Stack)", detail: "Central logs, uptime monitors and alerts", price: 700 },
  { name: "Media storage (DigitalOcean Spaces)", detail: "File uploads with access rules", price: 700 },
  { name: "Email notifications (Resend)", detail: "Sending domain setup and up to 5 email templates", price: 700 },
];

/** The monthly care plans. The yearly one is kept apart, so prices for a month and a year never sit side by side. */
export const carePlans: { name: string; points: string[]; price: number; unit: PriceUnit }[] = [
  {
    name: "Growth",
    points: ["5 change hours a month", "Replies the same business day"],
    price: 800,
    unit: "a month",
  },
  {
    name: "Priority",
    points: ["10 change hours a month", "Replies within 4 business hours, downtime included"],
    price: 1500,
    unit: "a month",
  },
];

export const yearlyCarePlan: PriceItem & { unit: PriceUnit } = {
  name: "Essentials",
  detail:
    "Essentials is one payment for the whole year, with 6 change hours to use across it. Replies by the next business day.",
  price: 1500,
  unit: "a year",
};

export const careExtras: PriceItem[] = [
  {
    name: "Additional hours",
    detail: "Work beyond a plan's included hours. Unused hours don't roll over",
    price: 175,
    unit: "an hour",
  },
  {
    name: "Backend upkeep, single server",
    detail: "Patching, backups, monitoring and incident handling",
    price: 350,
    unit: "a month",
  },
  {
    name: "Backend upkeep, high availability",
    detail: "Fewer hours, because the hosting fails over on its own",
    price: 175,
    unit: "a month",
  },
];

export const careIncludes =
  "Every plan includes security and dependency updates, uptime monitoring and a short monthly report. Support runs 9 a.m. to 6 p.m. Eastern Time, Monday to Friday.";

/**
 * AI services with a starting price. Setup is paid once and the monthly
 * price follows it, so the two are kept apart and never shown as one figure.
 */
export const aiReceptionist = {
  name: "AI receptionist",
  setup: 1750,
  points: [
    "One phone number, one calendar and up to 20 common questions",
    "Handoff to a person, and testing with real calls",
  ],
  monthly: 350,
  monthlyDetail:
    "We review calls, fix wrong answers and make small changes. You pay the phone and AI providers directly for calls.",
} as const;

export const aiAssessment = {
  name: "AI readiness assessment",
  price: 2100,
  points: [
    "For a business of up to about 15 people",
    "Up to 3 staff interviews and 5 workflows",
    "Finished within two weeks",
  ],
} as const;

/** The AI starting prices in words, for the FAQ and /llms.txt. */
export const aiReceptionistPrice = `${usd(aiReceptionist.setup)} for setup, paid once, then ${usd(aiReceptionist.monthly)} a month plus call charges`;
export const aiPriceSummary = `AI receptionists start at ${aiReceptionistPrice}. AI readiness assessments start at ${usd(aiAssessment.price)}.`;

/** Fees the client pays each provider directly, at the provider's published rates. */
export const providerCosts: { service: string; cost: string }[] = [
  { service: "Hosting (DigitalOcean)", cost: "From about $32 a month" },
  { service: "Apple Developer Program", cost: "$99 a year" },
  { service: "Google Play Console", cost: "$25 once" },
  { service: "Payments (Stripe)", cost: "2.9% + 30¢ per successful US card payment" },
  { service: "Email (Resend)", cost: "Free up to 3,000 emails a month" },
  { service: "Logging (Better Stack)", cost: "Free tier; production from $45 a month" },
  { service: "Source code (GitHub)", cost: "Free, or Team at $4 per user a month" },
  { service: "Windows code signing", cost: "From $9.99 a month" },
  { service: "Domain", cost: "Varies by registrar" },
];

const lowest = (prices: number[]) => Math.min(...prices);

/** The monthly care plan that costs least: the starting price for care plans. */
export const entryCarePlan = carePlans.reduce((low, plan) => (plan.price < low.price ? plan : low));

/** The summary rows of the price list, each with its starting price. */
export const categories = [
  {
    id: "websites",
    index: "01",
    title: "Websites",
    summary: "A one-page site or up to five pages, with search basics, SSL, analytics and hosting setup.",
    // Packages only: an extra page is an add-on, not a starting price.
    from: lowest(websites.slice(0, 2).map((item) => item.price)),
  },
  {
    id: "mobile",
    index: "02",
    title: "Mobile apps",
    summary: "Native or cross-platform, for iOS, Android or both, online or offline.",
    from: lowest(mobileBuilds.flatMap((build) => [build.prices.thin, build.prices.thick, build.prices.hybrid])),
  },
  {
    id: "desktop",
    index: "03",
    title: "Desktop apps",
    summary: "Windows and macOS apps shipped as direct downloads, with code signing and signed auto-updates.",
    from: lowest(desktop.slice(0, 2).map((item) => item.price)),
  },
  {
    id: "backend",
    index: "04",
    title: "Backend",
    summary: `APIs, a database, sign-in and a security baseline, with add-ons from ${usd(lowest(backendAddOns.map((item) => item.price)))}.`,
    from: backendCore.price,
  },
  {
    id: "care",
    index: "05",
    title: "Care plans",
    // "Monthly plans" keeps the starting price accurate: the yearly plan costs less over a year.
    summary: "Monthly plans for updates, security fixes, monitoring and change hours after launch.",
    from: entryCarePlan.price,
    unit: entryCarePlan.unit,
  },
  {
    id: "ai",
    index: "06",
    title: "AI services",
    summary: "AI receptionists and readiness assessments. Private AI and other AI projects are quoted.",
    from: lowest([aiReceptionist.setup, aiAssessment.price]),
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

const softwareIds: readonly CategoryId[] = ["websites", "backend", "mobile", "desktop"];

/** What the custom software page lists: builds that are paid for once, cheapest first. */
export const softwareStartingPrices = categories
  .filter((category) => softwareIds.includes(category.id))
  .sort((a, b) => a.from - b.from);

/** A sample itemized quote, built from the prices above. */
const exampleLines: { name: string; price: number }[] = [
  { name: "Mobile app, cross-platform thin client", price: mobileBuilds[1].prices.thin },
  { name: backendCore.name, price: backendCore.price },
  { name: backendAddOns[0].name, price: backendAddOns[0].price },
  { name: backendAddOns[8].name, price: backendAddOns[8].price },
];
const exampleTotal = exampleLines.reduce((sum, line) => sum + line.price, 0);

export const exampleQuote = {
  description:
    "A booking app for iOS and Android, with payments and email confirmations. Every line is a fixed price from the list above, and any agreed discount appears as its own line.",
  lines: exampleLines,
  total: exampleTotal,
  schedule: [
    { label: "40% to start", amount: Math.round(exampleTotal * 0.4) },
    { label: "30% at beta approval", amount: Math.round(exampleTotal * 0.3) },
    { label: "30% at launch", amount: Math.round(exampleTotal * 0.3) },
  ],
};

/** How billing works, in plain terms. */
export const commitments = [
  { title: "An itemized quote", detail: "A fixed price for each part of the project, agreed before work starts." },
  { title: "Discounts in plain view", detail: "Any discount appears as its own line, next to the standard price." },
  {
    title: "Payments by milestone",
    detail: "Under $5,000: half to start, half at launch. Above that: 40%, 30% and 30%. Care plans bill in advance.",
  },
  { title: "Everything is yours", detail: "Source code, designs and every account transfer to you, in your name." },
] as const;
