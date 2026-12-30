/**
 * Answer pages: one page per question a customer asks before buying.
 *
 * The page, its structured data, the sitemap, /llms.txt and the links to
 * it all read this list. Set `updated` by hand when the page's content
 * changes; it shows on the page.
 */
export type Answer = {
  path: `/answers/${string}`;
  question: string;
  /** The browser tab and search result title. */
  title: string;
  description: string;
  /** A founder's name, as written in src/lib/founders.ts. */
  author: string;
  /** ISO dates. */
  published: string;
  updated: string;
};

export const receptionistCost: Answer = {
  path: "/answers/ai-receptionist-cost",
  question: "How much does an AI receptionist cost for a small business?",
  title: "How much does an AI receptionist cost?",
  description: "What an AI receptionist costs a small business, what changes the price, and how to compare two quotes.",
  author: "Jerry Cox",
  published: "2026-12-30",
  updated: "2026-12-30",
};

export const mobileAppCost: Answer = {
  path: "/answers/mobile-app-cost",
  question: "How much does it cost to build a mobile app?",
  title: "How much does it cost to build a mobile app?",
  description:
    "What a small business mobile app costs, what changes the price, what you pay after launch, and when a website is enough.",
  author: "Jerry Cox",
  published: "2026-12-30",
  updated: "2026-12-30",
};

export const answers: Answer[] = [receptionistCost, mobileAppCost];
