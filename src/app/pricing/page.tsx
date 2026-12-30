import type { Metadata } from "next";
import Link from "next/link";

import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { PriceList } from "@/components/pricing/PriceList";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/site/JsonLd";
import { Logo } from "@/components/site/Logo";
import { Arrow } from "@/components/ui/Arrow";
import { Lines } from "@/components/ui/Lines";
import { pageMetadata } from "@/lib/metadata";
import { commitments, exampleQuote, providerCosts, usd } from "@/lib/pricing";
import { engagement } from "@/lib/site";
import { pricingStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Published prices for websites, mobile apps, desktop apps, backends and care plans from Nulle. Every quote is itemized and fixed before work starts.",
  path: "/pricing",
});

/** Published prices: a summary that opens into every price, an example quote, and how billing works. */
export default function PricingPage() {
  return (
    <>
      <a href="#main" className="btn btn-primary btn-sm skip-link">
        Skip to content
      </a>
      <Header logo={<Logo priority />} />
      <main id="main">
        {/* Introduction and the price list */}
        <section data-header-theme="light" className="theme-light">
          <div className="shell pb-[clamp(4.5rem,8vw,8rem)] pt-[clamp(8rem,14vw,12rem)]">
            <p className="label">Pricing</p>
            <h1 className="display mt-10 md:mt-14">
              <Lines lines={["Clear prices.", "No surprises."]} />
            </h1>
            <div className="mt-12 grid gap-x-6 gap-y-8 md:mt-16 md:grid-cols-12 md:items-end">
              <p className="lead md:col-span-8 lg:col-span-7" data-reveal>
                Start with the summary, open any service to see every price, and check the example quote below. Every
                quote is itemized and fixed before work starts.
              </p>
              <div className="md:col-span-4 md:col-start-9 md:justify-self-end" data-reveal>
                <Link href="/?intent=quote#contact" className="btn btn-primary">
                  Request a Quote
                  <Arrow />
                </Link>
              </div>
            </div>

            <div className="mt-20 md:mt-28">
              <PriceList consultationMinutes={engagement.consultationMinutes} />
            </div>
          </div>
        </section>

        {/* An example quote */}
        <section data-header-theme="stone" className="theme-stone">
          <div className="shell section-y">
            <p className="label">Example</p>
            <h2 className="display mt-10 md:mt-14">
              <Lines lines={["What a quote", "looks like."]} />
            </h2>
            <div className="mt-14 grid gap-x-6 gap-y-12 md:mt-20 md:grid-cols-12">
              <p className="max-w-[40ch] text-fg-soft md:col-span-5" data-reveal>
                {exampleQuote.description}
              </p>

              <div className="md:col-span-6 md:col-start-7" data-reveal>
                <table className="w-full border-collapse text-left tabular-nums">
                  <caption className="sr-only">Example quote</caption>
                  <thead>
                    <tr className="border-b border-line-strong">
                      <th scope="col" className="label py-4 pr-4 font-normal">
                        Item
                      </th>
                      <th scope="col" className="label py-4 text-right font-normal">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {exampleQuote.lines.map((line) => (
                      <tr key={line.name} className="border-b border-line">
                        <th scope="row" className="py-4 pr-4 font-medium">
                          {line.name}
                        </th>
                        <td className="py-4 text-right">{usd(line.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" className="pt-5 pr-4 text-[1.375rem] font-medium tracking-[-0.02em]">
                        Project total
                      </th>
                      <td className="pt-5 text-right text-[1.375rem] font-medium tracking-[-0.02em]">
                        {usd(exampleQuote.total)}
                      </td>
                    </tr>
                  </tfoot>
                </table>

                <div className="mt-8 border-t border-line-strong pt-5">
                  <p className="label">Paid in three steps</p>
                  <ul className="mt-2">
                    {exampleQuote.schedule.map((step) => (
                      <li key={step.label} className="flex justify-between gap-4 py-2.5 text-[0.9375rem] tabular-nums">
                        <span>{step.label}</span>
                        <span>{usd(step.amount)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Costs paid to providers */}
        <section data-header-theme="light" className="theme-light">
          <div className="shell section-y">
            <div className="grid gap-x-6 gap-y-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <p className="label">Your accounts</p>
                <h2 className="display mt-10 md:mt-14">
                  <Lines lines={["Paid directly", "by you."]} />
                </h2>
              </div>
              <p className="max-w-[52ch] text-fg-soft md:col-span-6" data-reveal>
                You open and own these accounts, so nothing is marked up and nothing is tied to us. Prices are each
                provider&rsquo;s published rates and can change.
              </p>
            </div>

            <dl className="mt-14 grid gap-x-6 md:mt-20 md:grid-cols-3" data-reveal>
              {providerCosts.map((item) => (
                <div key={item.service} className="border-t border-line py-5 pr-6">
                  <dt className="font-medium">{item.service}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-fg-soft">{item.cost}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* How billing works, and the next step */}
        <section data-header-theme="dark" className="theme-dark">
          <div className="shell section-y">
            <p className="label">How it works</p>
            <h2 className="display mt-10 md:mt-14">
              <Lines lines={["What you can", "count on."]} />
            </h2>
            <dl className="mt-16 grid gap-x-6 border-t border-line-strong sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
              {commitments.map((item) => (
                <div key={item.title} className="py-8 pr-6" data-reveal>
                  <dt className="text-[1.25rem] font-medium tracking-[-0.02em]">{item.title}</dt>
                  <dd className="mt-3 max-w-[36ch] text-[0.9375rem] text-fg-soft">{item.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-20 grid gap-x-6 gap-y-8 border-t border-line pt-12 md:mt-28 md:grid-cols-12 md:pt-16">
              <h2 className="title md:col-span-7" data-reveal>
                Ready to price your project?
              </h2>
              <div className="md:col-span-5 lg:col-span-4 lg:col-start-9" data-reveal>
                <p className="text-fg-soft">
                  Not sure what you need yet? Start with a free {engagement.consultationMinutes}-minute consultation.
                </p>
                <Link href="/?intent=quote#contact" className="btn btn-primary mt-8">
                  Request a Quote
                  <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollMotion />
      <JsonLd data={pricingStructuredData()} />
    </>
  );
}
