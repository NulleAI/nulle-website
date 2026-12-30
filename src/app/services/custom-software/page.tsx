import type { Metadata } from "next";
import Link from "next/link";

import { AnswerTable, BulletList } from "@/components/site/AnswerPage";
import { ServicePage } from "@/components/site/ServicePage";
import { AppTiles } from "@/components/ui/AppTiles";
import { mobileAppCost } from "@/lib/answers";
import { pageMetadata } from "@/lib/metadata";
import { entryCarePlan, exampleQuote, softwareStartingPrices, usd } from "@/lib/pricing";
import { softwareService } from "@/lib/services";
import { company, engagement } from "@/lib/site";

export const metadata: Metadata = pageMetadata(softwareService.page);

const payments = new Intl.ListFormat("en-US").format(exampleQuote.schedule.map((payment) => payment.label));

const steps = [
  {
    title: `Free ${engagement.consultationMinutes}-minute consultation.`,
    detail: "We learn what the software needs to do and who will use it.",
  },
  {
    title: "Itemized quote.",
    detail: "You get a fixed price for each part, and any discount appears as its own line.",
  },
  { title: "Design.", detail: "You see mockups and choose the changes before we build." },
  { title: "Build and beta.", detail: "You try a working version and approve it before launch." },
  { title: "Launch.", detail: "We submit apps under your developer accounts and hand everything over." },
];

/** The custom software service. Prices come from src/lib/pricing.ts. */
export default function CustomSoftwarePage() {
  return (
    <ServicePage
      service={softwareService}
      lead={`We design and build iPhone and Android apps, websites, desktop apps and the systems behind them, with AI built in where it helps. We’re based in Atlanta and work with businesses across the Southeast. Our prices are published, and every quote is fixed before work starts.`}
      sections={[
        {
          heading: "What we build",
          body: (
            <BulletList
              items={[
                { lead: "Mobile apps", text: "for iPhone, Android or both, online or offline" },
                {
                  lead: "Custom business apps and internal platforms",
                  text: "that replace spreadsheets, paper and retyping",
                },
                { lead: "Consumer apps", text: "you want to sell or offer to the public" },
                { lead: "Websites", text: "from one page up to a full small-business site" },
                { lead: "AI features", text: "added to software you already have" },
              ]}
            />
          ),
        },
        {
          heading: "Starting prices",
          body: (
            <>
              <p>Each of these is paid once, for the build.</p>
              <AnswerTable
                caption="Starting prices for custom software"
                columns={["Service", "What it covers", "Starts at"]}
                rows={softwareStartingPrices.map((category) => ({
                  name: category.title,
                  detail: category.summary,
                  value: usd(category.from),
                }))}
                prices
              />
              <p>
                The mobile app price is for one platform, when you already have a backend for it to use. After launch, care
                plans start at {usd(entryCarePlan.price)} a month.
              </p>
              <p>
                See{" "}
                <Link href="/pricing" className="quiet-link">
                  every price
                </Link>
                , or{" "}
                <Link href={mobileAppCost.path} className="quiet-link">
                  what a mobile app costs, with examples
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          heading: "Apps we’ve built",
          body: (
            <>
              <p>These are our own apps on the App Store.</p>
              <AppTiles className="grid grid-cols-1 gap-3 xl:grid-cols-2" />
            </>
          ),
        },
        {
          heading: "How a project runs",
          body: (
            <>
              <ol className="list-decimal space-y-2.5 pl-5 marker:text-fg-mute">
                {steps.map((step) => (
                  <li key={step.title} className="max-w-[62ch]">
                    <strong className="font-medium text-fg">{step.title} </strong>
                    {step.detail}
                  </li>
                ))}
              </ol>
              <p>
                Payments follow the work. Under $5,000, it&rsquo;s half to start and half at launch. Above that,
                it&rsquo;s {payments}.
              </p>
            </>
          ),
        },
        {
          heading: "What you own",
          body: (
            <p>
              The source code, designs and every account are yours, in your name. If you change developers later, you
              take all of it with you.
            </p>
          ),
        },
        {
          heading: "Who builds it",
          body: (
            <p>
              Nulle was founded in {company.foundingYear} by{" "}
              <Link href="/founders" className="quiet-link">
                Jerry Cox and Rahiem Klugh
              </Link>
              , two software engineers who have shipped enterprise software since 2011. Jerry&rsquo;s background is in
              secure cloud systems, and Rahiem&rsquo;s is in iPhone and other mobile apps.
            </p>
          ),
        },
        {
          heading: "When you don’t need custom software",
          body: (
            <p>
              If a product you can subscribe to already does the job, use it. Custom software makes sense when your
              process is what sets you apart, or when you&rsquo;re paying for several tools that don&rsquo;t work
              together.
            </p>
          ),
        },
      ]}
      closing={{
        title: "What do you want to build?",
        body: "We’ll learn what you need, then send an itemized quote.",
      }}
    />
  );
}
