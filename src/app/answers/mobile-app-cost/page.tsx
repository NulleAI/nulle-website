import type { Metadata } from "next";
import Link from "next/link";

import { AnswerPage, AnswerTable, BulletList, SourceLink } from "@/components/site/AnswerPage";
import { Arrow } from "@/components/ui/Arrow";
import { mobileAppCost } from "@/lib/answers";
import { pageMetadata } from "@/lib/metadata";
import {
  backendAddOns,
  backendCore,
  categories,
  entryCarePlan,
  exampleQuote,
  mobileBuilds,
  mobileIncludes,
  providerCosts,
  usd,
  type MobileKind,
} from "@/lib/pricing";
import { engagement } from "@/lib/site";

export const metadata: Metadata = pageMetadata(mobileAppCost);

const [onePlatform, sharedCodebase, separateApps] = mobileBuilds;

const kinds: { id: MobileKind; name: string }[] = [
  { id: "thin", name: "Needs a connection" },
  { id: "thick", name: "Works offline, with everything kept on the phone" },
  { id: "hybrid", name: "Works offline, then syncs when it reconnects" },
];

const examples = [
  {
    name: "A checklist app that keeps everything on the phone",
    detail: "One platform, works offline, no backend",
    value: usd(onePlatform.prices.thick),
  },
  {
    // The same project as the example quote on the pricing page.
    name: "A booking app for customers",
    detail: "iPhone and Android from one codebase, a backend, card payments and email confirmations",
    value: usd(exampleQuote.total),
  },
  {
    name: "A job tracker for a field team",
    detail: "Separate iPhone and Android apps that work offline and sync, and a backend",
    value: usd(separateApps.prices.hybrid + backendCore.price),
  },
];

/** Four columns are tight on the narrowest phones, so the type steps down there. */
const buildHeading =
  "label pb-4 pl-2 text-right align-bottom font-normal max-[380px]:text-[0.625rem] max-[380px]:tracking-normal";

/** These throw on a name that isn't on the price list, so a renamed item fails the build. */
function startingPrice(id: (typeof categories)[number]["id"]): string {
  const category = categories.find((candidate) => candidate.id === id);
  if (!category) throw new Error(`No price category "${id}"`);
  return usd(category.from);
}

function addOnPrice(name: string): string {
  const addOn = backendAddOns.find((candidate) => candidate.name === name);
  if (!addOn) throw new Error(`No backend add-on "${name}"`);
  return usd(addOn.price);
}

function providerFee(service: string): string {
  const fee = providerCosts.find((candidate) => candidate.service === service)?.cost.match(/\$[\d,.]+/)?.[0];
  if (!fee) throw new Error(`No provider fee for "${service}"`);
  return fee;
}

const payments = new Intl.ListFormat("en-US").format(exampleQuote.schedule.map((payment) => payment.label));

/** What a mobile app costs. Nulle's own prices come from src/lib/pricing.ts. */
export default function MobileAppCostPage() {
  return (
    <AnswerPage
      answer={mobileAppCost}
      lead={`Our app prices start at ${startingPrice("mobile")} for one platform, if you already have a backend, which is the server and database behind the app. A booking app for iPhone and Android, with a new backend, card payments and email confirmations, comes to ${usd(exampleQuote.total)}. The price depends mostly on how many platforms you need, whether the app works offline, and what it connects to.`}
      sections={[
        {
          heading: "What other companies charge",
          body: (
            <>
              <p>
                Most app projects reviewed on{" "}
                <SourceLink href="https://clutch.co/directory/mobile-application-developers/pricing">Clutch</SourceLink>
                , a directory that ranks software companies, cost $10,000 to $49,999. The average is higher, at about
                $91,000 (December 2026).
              </p>
              <p>
                Check what&rsquo;s included before you compare totals. One quote may cover design, the backend and store
                submission, while another leaves them out.
              </p>
            </>
          ),
        },
        {
          heading: "What you’re paying for",
          body: (
            <BulletList
              items={[
                { lead: "The app.", text: "The design, the screens and the code that runs on the phone." },
                {
                  lead: "The backend.",
                  text: "You need one if people sign in, or if customers and staff share the same information.",
                },
                {
                  lead: "Connected features.",
                  text: "Payments, push notifications, email, and links to systems you already use.",
                },
                { lead: "Upkeep.", text: "Hosting, updates and fixes after launch." },
              ]}
            />
          ),
        },
        {
          heading: "What an app costs with us",
          body: (
            <>
              <p>
                These are our published prices for the app itself, with up to 8 screens, on one platform or on both
                iPhone and Android.
              </p>
              <table className="w-full table-fixed border-collapse text-left">
                <caption className="sr-only">App prices by how the app works and which phones it runs on</caption>
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className="label w-[34%] pb-4 pr-3 align-bottom font-normal max-[380px]:w-[31%] max-[380px]:text-[0.625rem] max-[380px]:tracking-normal sm:w-[28%] sm:pr-6">
                      How the app works
                    </th>
                    <th scope="col" className={buildHeading}>
                      One platform
                    </th>
                    <th scope="col" className={buildHeading}>
                      Both, shared codebase
                    </th>
                    <th scope="col" className={buildHeading}>
                      Both, separate apps
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {kinds.map((kind) => (
                    <tr key={kind.id} className="border-b border-line">
                      <th
                        scope="row"
                        className="py-4 pr-3 align-baseline text-[0.9375rem] font-medium leading-snug text-fg max-[380px]:text-[0.8125rem] sm:pr-6 sm:text-[1rem]"
                      >
                        {kind.name}
                      </th>
                      {[onePlatform, sharedCodebase, separateApps].map((build) => (
                        <td
                          key={build.id}
                          className="py-4 pl-2 text-right align-baseline text-[0.9375rem] tabular-nums text-fg max-[380px]:text-[0.8125rem] sm:text-[1.0625rem]"
                        >
                          {usd(build.prices[kind.id])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                The first and third kinds need a backend. If you don&rsquo;t have one, a new one starts at{" "}
                {usd(backendCore.price)}.
              </p>
            </>
          ),
        },
        {
          heading: "Three examples",
          body: (
            <AnswerTable
              caption="Three example apps and their total prices"
              columns={["App", "What’s in it", "Total"]}
              rows={examples}
              prices
            />
          ),
        },
        {
          heading: "What changes the price",
          body: (
            <BulletList
              items={[
                {
                  lead: "Platforms.",
                  text: "One shared codebase for iPhone and Android costs less than two separate native apps.",
                },
                {
                  lead: "Screens.",
                  text: `Each screen past the first 8 starts at ${usd(onePlatform.prices.screen)}.`,
                },
                {
                  lead: "Offline use.",
                  text: "Saving work without a signal and syncing it later takes more building and testing.",
                },
                {
                  lead: "Features.",
                  text: `Card payments add ${addOnPrice("Payment gateway (Stripe)")}, push notifications add ${addOnPrice("Push notifications")}, and each connection to another service adds ${addOnPrice("Third-party integration")}.`,
                },
                {
                  lead: "Confidential information.",
                  text: "Health, legal and financial details need stricter handling.",
                },
              ]}
            />
          ),
        },
        {
          heading: "What you pay after launch",
          body: (
            <>
              <BulletList
                items={[
                  {
                    lead: "Once:",
                    text: (
                      <>
                        a Google Play developer account,{" "}
                        <SourceLink href="https://support.google.com/googleplay/android-developer/answer/6112435?hl=en">
                          {providerFee("Google Play Console")}
                        </SourceLink>
                        .
                      </>
                    ),
                  },
                  {
                    lead: "Every year:",
                    text: (
                      <>
                        an Apple developer membership,{" "}
                        <SourceLink href="https://developer.apple.com/programs/enroll/">
                          {providerFee("Apple Developer Program")}
                        </SourceLink>
                        .
                      </>
                    ),
                  },
                  {
                    lead: "Every month:",
                    text: `hosting from about ${providerFee("Hosting (DigitalOcean)")}, if your app has a backend. If you’d like us to look after the app, monthly care plans start at ${usd(entryCarePlan.price)}.`,
                  },
                ]}
              />
              <p>
                Card processors also take a fee from each payment. Apple takes a commission on paid apps and in-app
                purchases. It&rsquo;s{" "}
                <SourceLink href="https://developer.apple.com/app-store/small-business-program/">
                  15% for small businesses
                </SourceLink>{" "}
                that join its program and earn up to $1 million a year from their apps.
              </p>
              <p>
                If you sell appointments, meals or products,{" "}
                <SourceLink href="https://developer.apple.com/app-store/review/guidelines/">
                  Apple&rsquo;s rules
                </SourceLink>{" "}
                have you take payment another way, such as by card or Apple Pay. That commission doesn&rsquo;t apply to
                those sales. Google Play sets its own{" "}
                <SourceLink href="https://support.google.com/googleplay/android-developer/answer/112622?hl=en">
                  rules and fees
                </SourceLink>
                .
              </p>
            </>
          ),
        },
        {
          heading: "Set up the store accounts early",
          body: (
            <p>
              Open both developer accounts in your business&rsquo;s name, so the app is listed under it. Apple asks
              businesses for a{" "}
              <SourceLink href="https://developer.apple.com/programs/enroll/">D-U-N-S Number</SourceLink>, a nine-digit
              business ID from Dun &amp; Bradstreet. If you open a new personal Google account instead, you must{" "}
              <SourceLink href="https://support.google.com/googleplay/android-developer/answer/14151465?hl=en">
                run a test
              </SourceLink>{" "}
              with at least 12 people for 14 days before the app can go public.
            </p>
          ),
        },
        {
          heading: "When you don’t need an app",
          body: (
            <>
              <p>
                If customers only need information, a contact form or a booking link, a website that works well on phones
                does the job for less. Ours start at {startingPrice("websites")}. Apple can also turn down an app
                that&rsquo;s little more than a repackaged website.
              </p>
              <p>
                An app makes sense when people use it often, need it without a signal, or rely on the phone&rsquo;s
                camera, location or notifications.
              </p>
            </>
          ),
        },
        {
          heading: "How to compare two quotes",
          body: (
            <>
              <p>Ask each company:</p>
              <BulletList
                items={[
                  { text: "Does the price include design, the backend and submission to the app stores?" },
                  { text: "How many screens and rounds of changes are included?" },
                  { text: "Will the developer accounts and source code be in our name?" },
                  { text: "Is the price fixed, or an estimate billed by the hour?" },
                  { text: "What will it cost to keep the app running and updated?" },
                ]}
              />
            </>
          ),
        },
        {
          heading: "How we price one",
          body: (
            <>
              <p>
                We start with a free {engagement.consultationMinutes}-minute consultation to learn what the app needs to
                do. You then get an itemized quote, fixed before work starts.
              </p>
              <p>{mobileIncludes}</p>
              <BulletList
                items={[
                  { lead: "Payment in three parts.", text: `${payments}.` },
                  {
                    lead: "Everything is yours.",
                    text: "The source code, designs and accounts are in your name.",
                  },
                ]}
              />
              <p>
                See{" "}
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
      ]}
    />
  );
}
