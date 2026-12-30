import type { Metadata } from "next";
import Link from "next/link";

import { AnswerPage, BulletList, SourceLink } from "@/components/site/AnswerPage";
import { Arrow } from "@/components/ui/Arrow";
import { receptionistCost } from "@/lib/answers";
import { pageMetadata } from "@/lib/metadata";
import { aiReceptionist, aiReceptionistPrice, usd } from "@/lib/pricing";
import { engagement } from "@/lib/site";

export const metadata: Metadata = pageMetadata(receptionistCost);

const options = [
  {
    name: "Ready-made AI service",
    billing: "Monthly plan, with extra charges past a set number of minutes or calls",
    fit: "Simple questions and standard bookings",
  },
  {
    name: "AI receptionist built for you",
    billing: "One setup price, then a monthly running cost",
    fit: "Your own booking rules, several systems, or confidential calls",
  },
  {
    name: "Human answering service",
    billing: "Monthly plan based on minutes or calls",
    fit: "Calls that need a person every time",
  },
];

/** What an AI receptionist costs. Nulle's own prices come from src/lib/pricing.ts. */
export default function ReceptionistCostPage() {
  return (
    <AnswerPage
      answer={receptionistCost}
      lead={`A ready-made AI receptionist usually costs about $25 to $500 a month, depending on how many calls you get. One built around your own calendar, systems and call rules costs more to set up, then has its own monthly cost. Ours starts at ${aiReceptionistPrice}.`}
      sections={[
        {
          heading: "What you’re paying for",
          body: (
            <>
              <p>Every quote has two parts, and they should be listed separately.</p>
              <BulletList
                items={[
                  {
                    lead: "Setup, paid once.",
                    text: "Writing the answers, connecting your phone number and calendar, and testing with real calls.",
                  },
                  {
                    lead: "Running cost, paid monthly.",
                    text: "Call time, the phone line, and changes to what it says.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          heading: "Three ways to get your phone answered",
          body: (
            <>
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Three ways to get your phone answered, compared</caption>
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className="label pb-4 pr-6 font-normal">
                      Option
                    </th>
                    <th scope="col" className="label hidden pb-4 pr-6 font-normal sm:table-cell">
                      How it&rsquo;s usually billed
                    </th>
                    <th scope="col" className="label pb-4 font-normal">
                      Good fit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {options.map((option) => (
                    <tr key={option.name} className="border-b border-line">
                      <th scope="row" className="w-1/2 py-4 pr-6 align-baseline font-medium text-fg sm:w-[30%]">
                        {option.name}
                        <span className="mt-1 block text-[0.875rem] font-normal text-fg-soft sm:hidden">
                          {option.billing}
                        </span>
                      </th>
                      <td className="hidden py-4 pr-6 align-baseline text-[0.9375rem] sm:table-cell">
                        {option.billing}
                      </td>
                      <td className="py-4 align-baseline text-[0.9375rem]">{option.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                A human service costs more per minute. Ruby, for example, lists plans from $255 a month for 50 minutes
                to $1,770 a month for 500 minutes. That&rsquo;s about $3.50 to $5 a minute.
              </p>
            </>
          ),
        },
        {
          heading: "What changes the price",
          body: (
            <BulletList
              items={[
                { lead: "Call volume.", text: "More calls and longer calls mean more minutes." },
                {
                  lead: "What it does on the call.",
                  text: "Sharing your hours is simple. Booking, rescheduling and updating customer records takes more work.",
                },
                {
                  lead: "How many systems it connects to.",
                  text: "Each calendar, customer database or phone system adds setup and testing.",
                },
                {
                  lead: "Confidential information.",
                  text: "Healthcare and legal calls need stricter handling and stronger contracts.",
                },
              ]}
            />
          ),
        },
        {
          heading: "How to compare two quotes",
          body: (
            <>
              <p>
                Services bill by the minute, by the call or by the caller, so headline prices don&rsquo;t line up. Work
                out one monthly figure from your own calls instead.
              </p>
              <p>
                For example, 200 calls a month at 3 minutes each is 600 minutes. At 25 cents a minute, that&rsquo;s $150
                a month. A plan that includes 500 minutes would charge you extra for the other 100.
              </p>
              <p>Then ask each provider:</p>
              <BulletList
                items={[
                  { text: "What happens when we go past the limit?" },
                  { text: "Is setup included, or billed separately?" },
                  { text: "What does it cost to change what it says?" },
                  { text: "Can we leave at any time, and do we keep our phone number?" },
                ]}
              />
            </>
          ),
        },
        {
          heading: "What to check before you sign",
          body: (
            <BulletList
              items={[
                { text: "Callers are told they’re speaking with an AI, and told if the call is recorded." },
                { text: "A caller can always reach a person, and urgent calls go straight to one." },
                { text: "You know where recordings and transcripts are kept, for how long, and who can see them." },
                {
                  text: "For a healthcare practice, the provider signs a business associate agreement before it handles any patient information. For a law firm, the receptionist avoids confidential details until a conflict check is done.",
                },
              ]}
            />
          ),
        },
        {
          heading: "When it isn’t worth it",
          body: (
            <p>
              If you only miss a few calls a week, voicemail and a quick call back may be enough. If most of your calls
              are urgent or sensitive, keep a person on the phone and use AI only to take messages after hours.
            </p>
          ),
        },
        {
          heading: "How we price one",
          body: (
            <>
              <p>
                We start with a free {engagement.consultationMinutes}-minute consultation to learn what your callers ask
                for. You then get an itemized quote, fixed before work starts. Typical projects take{" "}
                {engagement.typicalTimeline}.
              </p>
              <BulletList
                items={[
                  {
                    lead: `Setup from ${usd(aiReceptionist.setup)}, paid once.`,
                    text: `${aiReceptionist.points.join(". ")}.`,
                  },
                  {
                    lead: `Running it from ${usd(aiReceptionist.monthly)} a month.`,
                    text: "We review calls, fix wrong answers and make small changes.",
                  },
                  {
                    lead: "Call charges, paid by you.",
                    text: "You pay the phone and AI providers directly, so the accounts stay yours.",
                  },
                ]}
              />
              <p>
                Connecting other systems, adding a second language, and handling healthcare or legal calls are quoted
                separately. See{" "}
                <Link href="/pricing" className="quiet-link">
                  all our prices
                </Link>
                .
              </p>
              <p className="pt-4">
                <Link href="/#contact" className="btn btn-primary">
                  Book a free consultation
                  <Arrow />
                </Link>
              </p>
            </>
          ),
        },
        {
          heading: "Where the prices come from",
          body: (
            <p>
              The low and high ends of the ready-made range are plans listed by{" "}
              <SourceLink href="https://www.getaira.io/receptionist/pricing">Aira</SourceLink> ($24.95 a month for 30
              calls) and <SourceLink href="https://smith.ai/pricing/ai-receptionist">Smith.ai</SourceLink> ($500 a month
              for 300 calls). The human service prices are from{" "}
              <SourceLink href="https://www.ruby.com/plans-and-pricing/">Ruby</SourceLink>. We checked all three on
              December 30, 2026, and they can change.
            </p>
          ),
        },
      ]}
    />
  );
}
