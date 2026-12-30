import { aiAssessment, aiReceptionist, usd } from "./pricing";

/**
 * What Nulle offers. The Expertise section shows these; the structured
 * data and /llms.txt describe the same four services from this list, so
 * the page and what search engines read never drift apart.
 *
 * `id` matches the "need" options in the contact form. A service with a
 * `page` has its own page, which the Expertise section, footer, sitemap,
 * structured data and /llms.txt link to.
 */
export const services = [
  {
    id: "agents",
    index: "01",
    title: "AI Agents & Automation",
    summary:
      "Calls answered, questions handled, and appointments booked, without adding to your team’s day.",
    includes: [
      "AI receptionists",
      "Customer support agents",
      "Automated scheduling",
      "Lead qualification",
      "Business process automation",
    ],
    page: {
      path: "/services/ai-agents",
      heading: "AI agents and automation for small businesses in Atlanta",
      /** The browser tab and search result title. */
      title: "AI agents and automation in Atlanta",
      description: `AI receptionists, support agents, scheduling and lead handling for small businesses in Atlanta and the Southeast. Receptionists start at ${usd(aiReceptionist.setup)} for setup.`,
      /** The footer link. */
      label: "AI agents",
      /** The link from the Expertise section. */
      more: "How our AI agents work",
      /** ISO date the content last changed, set by hand. */
      updated: "2026-12-30",
    },
  },
  {
    id: "strategy",
    index: "02",
    title: "AI Strategy & Consulting",
    summary:
      "We look at how your business really runs, find where AI will make a difference, and give you a practical plan to get there.",
    includes: [
      "Operations review",
      "Opportunity mapping",
      "Workflow improvement",
      "Implementation planning",
    ],
    page: {
      path: "/services/ai-strategy",
      heading: "AI strategy and consulting in Atlanta",
      title: "AI strategy consultants in Atlanta",
      description: `We find where AI would help your business and give you a practical plan to get there. Based in Atlanta. AI readiness assessments start at ${usd(aiAssessment.price)}.`,
      label: "AI strategy",
      more: "How we help you plan for AI",
      updated: "2026-12-30",
    },
  },
  {
    id: "private-ai",
    index: "03",
    title: "Private AI & Infrastructure",
    summary:
      "AI that works with your own knowledge, in an environment you control. Designed for teams that handle confidential information, such as law firms and healthcare practices.",
    includes: [
      "Private AI assistants",
      "Internal knowledge systems",
      "Controlled AI deployments",
    ],
    page: {
      path: "/services/private-ai",
      heading: "Private AI for law firms and healthcare practices in Atlanta",
      title: "Private AI for Atlanta law firms and healthcare",
      description:
        "AI assistants that answer from your own documents, in an environment you control. Built in Atlanta for teams that handle confidential information.",
      label: "Private AI",
      more: "How our private AI works",
      updated: "2026-12-30",
    },
  },
  {
    id: "software",
    index: "04",
    title: "Custom Software & Mobile Apps",
    summary:
      "From intelligent business tools to beautifully engineered iOS and Android applications, we turn ambitious ideas into production-ready software.",
    includes: [
      "Native iOS & Android apps",
      "Custom business apps",
      "Consumer digital products",
      "AI integrations",
      "Internal platforms",
    ],
    platforms: true,
    page: {
      path: "/services/custom-software",
      heading: "Custom software and mobile app development in Atlanta",
      title: "Custom software and app developers in Atlanta",
      description:
        "iPhone and Android apps, websites, desktop apps and the systems behind them, built in Atlanta with AI where it helps. Published prices, fixed quotes.",
      label: "Custom software",
      more: "How we build software and apps",
      updated: "2026-12-30",
    },
  },
] as const;

export type Service = (typeof services)[number];
export type ServiceWithPage = Extract<Service, { page: object }>;

/** The services that have their own page. */
export const servicePages = services.filter((service): service is ServiceWithPage => "page" in service);

function servicePage<Id extends ServiceWithPage["id"]>(id: Id) {
  const service = servicePages.find((candidate) => candidate.id === id);
  if (!service) throw new Error(`No service page "${id}"`);
  return service;
}

export const agentsService = servicePage("agents");
export const strategyService = servicePage("strategy");
export const privateAiService = servicePage("private-ai");
export const softwareService = servicePage("software");
