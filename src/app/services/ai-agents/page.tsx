import type { Metadata } from "next";
import Link from "next/link";

import { BulletList } from "@/components/site/AnswerPage";
import { ServicePage, StepList } from "@/components/site/ServicePage";
import { receptionistCost } from "@/lib/answers";
import { pageMetadata } from "@/lib/metadata";
import { aiReceptionist, aiReceptionistPrice, usd } from "@/lib/pricing";
import { agentsService } from "@/lib/services";
import { engagement } from "@/lib/site";

export const metadata: Metadata = pageMetadata(agentsService.page);

/** The AI agents service. Prices come from src/lib/pricing.ts. */
export default function AiAgentsPage() {
  return (
    <ServicePage
      service={agentsService}
      lead={`We build AI agents that answer calls, handle customer questions and book appointments, without adding to your team’s day. We’re based in Atlanta and work with businesses across the Southeast. AI receptionists start at ${aiReceptionistPrice}.`}
      sections={[
        {
          heading: "What we build",
          body: (
            <BulletList
              items={[
                {
                  lead: "AI receptionists.",
                  text: "They answer calls, share your hours and services, book appointments, and pass callers to a person.",
                },
                {
                  lead: "Customer support agents.",
                  text: "They answer common questions from information you’ve approved, and send the rest to your team.",
                },
                { lead: "Automated scheduling.", text: "Customers book, move or cancel against your real calendar." },
                {
                  lead: "Lead qualification.",
                  text: "New inquiries get the questions you’d ask yourself, and good fits go to the right person.",
                },
                {
                  lead: "Business process automation.",
                  text: "Information moves between the tools you already use, so nobody retypes it.",
                },
              ]}
            />
          ),
        },
        {
          heading: "Where to start",
          body: (
            <>
              <p>
                Start with one task that happens often, follows clear rules and is easy to check. Missed calls are a
                common first choice, because each one can be a customer who calls someone else.
              </p>
              <p>
                An AI receptionist can take every call, or only the ones that come in after hours or while your line is
                busy.
              </p>
            </>
          ),
        },
        {
          heading: "What every agent has",
          body: (
            <BulletList
              items={[
                { lead: "A clear introduction.", text: "People are told they’re dealing with an AI." },
                {
                  lead: "A way to reach a person.",
                  text: "Anything urgent, unusual or sensitive goes to your team.",
                },
                {
                  lead: "Approved answers only.",
                  text: "It works from information you’ve checked, and says so when it doesn’t know.",
                },
                { lead: "Accounts in your name.", text: "You own the accounts and can see what they cost." },
              ]}
            />
          ),
        },
        {
          heading: "How a project runs",
          body: (
            <>
              <StepList
                steps={[
                  {
                    title: `Free ${engagement.consultationMinutes}-minute consultation.`,
                    detail: "We learn what your customers ask for and how your team handles it today.",
                  },
                  { title: "Itemized quote.", detail: "You get a fixed price for each part before work starts." },
                  {
                    title: "Build and test.",
                    detail:
                      "We set up the agent, connect it to your tools and test it with real calls or questions.",
                  },
                  {
                    title: "Launch and improve.",
                    detail:
                      "As part of the monthly price, we review how it’s doing, fix wrong answers and make small changes.",
                  },
                ]}
              />
              <p>Typical projects take {engagement.typicalTimeline}.</p>
            </>
          ),
        },
        {
          heading: "What it costs",
          body: (
            <>
              <p>An AI receptionist has three separate costs.</p>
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
                Other agents and automations are quoted after the consultation, because the price depends on how many
                systems they connect to.
              </p>
              <p>
                See{" "}
                <Link href={receptionistCost.path} className="quiet-link">
                  what an AI receptionist costs, compared
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          heading: "When an agent isn’t the right fit",
          body: (
            <p>
              If a task only comes up a few times a week, or every case needs careful judgment, keep it with a person.
              We&rsquo;ll tell you that in the consultation.
            </p>
          ),
        },
      ]}
      closing={{
        title: "Which task would you hand over first?",
        body: "We’ll learn how it works today, and tell you whether an agent is the right fit.",
      }}
    />
  );
}
