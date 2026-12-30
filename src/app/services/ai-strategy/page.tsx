import type { Metadata } from "next";
import Link from "next/link";

import { BulletList } from "@/components/site/AnswerPage";
import { ServicePage, StepList } from "@/components/site/ServicePage";
import { pageMetadata } from "@/lib/metadata";
import { aiAssessment, usd } from "@/lib/pricing";
import { strategyService } from "@/lib/services";
import { company, engagement } from "@/lib/site";

export const metadata: Metadata = pageMetadata(strategyService.page);

/** The AI strategy service. Prices come from src/lib/pricing.ts. */
export default function AiStrategyPage() {
  return (
    <ServicePage
      service={strategyService}
      lead={`We look at how your business really runs, find where AI will make a difference, and give you a practical plan to get there. We’re based in Atlanta and work with businesses across the Southeast. AI readiness assessments start at ${usd(aiAssessment.price)}.`}
      sections={[
        {
          heading: "What we help you decide",
          body: (
            <BulletList
              items={[
                { text: "Which tasks AI could take on, and which should stay with people" },
                { text: "What to fix in a process before adding any software" },
                { text: "What to build first, what it will cost, and what it should save you" },
                { text: "Which information needs extra protection" },
              ]}
            />
          ),
        },
        {
          heading: "What’s included",
          body: (
            <BulletList
              items={[
                {
                  lead: "Operations review.",
                  text: "We learn how work moves through your business, and where time is lost.",
                },
                {
                  lead: "Opportunity mapping.",
                  text: "We find the tasks where AI would help, and rank them by value to you.",
                },
                {
                  lead: "Workflow improvement.",
                  text: "We point out steps to fix or remove, with or without AI.",
                },
                {
                  lead: "Implementation planning.",
                  text: "We set out the order, cost, risks and who does what.",
                },
              ]}
            />
          ),
        },
        {
          heading: "The AI readiness assessment",
          body: (
            <>
              <p>This is the usual place to start. It starts at {usd(aiAssessment.price)}, paid once.</p>
              <BulletList items={aiAssessment.points.map((text) => ({ text }))} />
              <p>Assessments for larger teams are quoted after a free consultation.</p>
            </>
          ),
        },
        {
          heading: "How it runs",
          body: (
            <>
              <StepList
                steps={[
                  {
                    title: `Free ${engagement.consultationMinutes}-minute consultation.`,
                    detail: "We learn how your business works and whether an assessment makes sense.",
                  },
                  { title: "Itemized quote.", detail: "The price is fixed before work starts." },
                  {
                    title: "Interviews and review.",
                    detail: "We talk to the people who do the work, and look at the systems they use.",
                  },
                  { title: "Your plan.", detail: "We walk you through what we found and what we’d do first." },
                ]}
              />
              <p>The plan is yours. You can build it with us, with your own team or with someone else.</p>
            </>
          ),
        },
        {
          heading: "Who you’ll work with",
          body: (
            <p>
              Nulle was founded in {company.foundingYear} by{" "}
              <Link href="/founders" className="quiet-link">
                Jerry Cox and Rahiem Klugh
              </Link>
              , two software engineers who have shipped enterprise software since 2011. We build software as well as
              advise on it, so our plans account for what it takes to build and run each idea.
            </p>
          ),
        },
        {
          heading: "When you don’t need a consultant",
          body: (
            <>
              <p>
                If you already know the one task you want to fix, skip the assessment. Book a free consultation and we
                can quote that project directly.
              </p>
              <p>
                If nobody can describe how a process works today, write it down first. That often saves time on its
                own, and it makes any later work cheaper.
              </p>
            </>
          ),
        },
      ]}
      closing={{
        title: "Not sure where AI fits?",
        body: "We’ll learn how your business works, and tell you whether an assessment makes sense.",
      }}
    />
  );
}
