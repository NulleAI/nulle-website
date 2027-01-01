import { mobileAppCost, receptionistCost } from "@/lib/answers";
import { aiPriceSummary, aiReceptionistPrice, categories, entryCarePlan, usd } from "@/lib/pricing";
import { apps, company, engagement, site } from "@/lib/site";

/**
 * Questions people ask about Nulle, answered in plain sentences.
 *
 * The homepage shows these and the FAQPage structured data repeats them
 * word for word, which is what search engines expect. Every answer comes
 * from facts stated elsewhere on the site or confirmed by Nulle; add
 * nothing here that the business has not said. A `link` shows under the
 * answer and is not part of its text.
 */

const writeToUs = site.contactEmail ? `, or email ${site.contactEmail}` : "";
const appStoreNames = new Intl.ListFormat("en-US").format(
  apps.filter((app) => app.platform === "iOS").map((app) => app.name),
);
const fromPrice = (id: (typeof categories)[number]["id"]) => usd(categories.find((category) => category.id === id)!.from);

export const faq = [
  {
    question: "What does Nulle do?",
    answer: `${company.summary} We design and build intelligent solutions that simplify how businesses work: AI agents and automation, AI strategy and consulting, private AI and infrastructure, and custom software and mobile apps.`,
  },
  {
    question: "Where is Nulle based, and who do you work with?",
    answer: `Nulle is based in ${company.basedIn}, and works with businesses across ${company.serves}, including teams that handle confidential information, such as law firms and healthcare practices.`,
  },
  {
    question: "Who founded Nulle?",
    answer: `Nulle was founded in ${company.foundingYear} by Jerry Cox and Rahiem Klugh, two software engineers who have shipped enterprise software since 2011, with 30 years of combined experience. Jerry leads product and engineering. Rahiem leads strategy and partnerships.`,
  },
  {
    question: "How does working with Nulle start?",
    answer: `Every engagement starts with a free ${engagement.consultationMinutes}-minute consultation. We use it to learn how your business actually works, so what we recommend is based on accurate information. Book one through the contact form${writeToUs}.`,
  },
  {
    question: "How long does a project take?",
    answer: `Typical timelines run ${engagement.typicalTimeline}. The exact timeline is set during the consultation and depends on the scope of work.`,
  },
  {
    question: "How much does it cost?",
    answer: `Our prices are published on our pricing page: websites from ${fromPrice("websites")}, mobile apps from ${fromPrice("mobile")}, desktop apps from ${fromPrice("desktop")}, and monthly care plans from ${usd(entryCarePlan.price)}. ${aiPriceSummary} Every quote is itemized and fixed before work starts. Private AI and other AI projects are quoted after the free ${engagement.consultationMinutes}-minute consultation, once we understand what you need.`,
  },
  {
    question: "What is private AI?",
    answer:
      "Private AI is AI that works with your own knowledge, in an environment you control: private AI assistants, internal knowledge systems, and controlled AI deployments. It is designed for teams that handle confidential information, such as law firms and healthcare practices.",
  },
  {
    question: "Can Nulle set up an AI receptionist for my business?",
    answer: `Yes. AI receptionists are part of our AI agents and automation work, alongside customer support agents, automated scheduling, lead qualification, and business process automation. Calls are answered, questions handled, and appointments booked, without adding to your team’s day. Prices start at ${aiReceptionistPrice}.`,
    link: { label: "What an AI receptionist costs, compared", href: receptionistCost.path },
  },
  {
    question: "Do you build iOS and Android apps?",
    answer: `Yes. We build native iOS and Android apps, custom business apps, consumer digital products, AI integrations, and internal platforms. Our own apps on the App Store include ${appStoreNames}.`,
    link: { label: "What a mobile app costs, with examples", href: mobileAppCost.path },
  },
] as const;
