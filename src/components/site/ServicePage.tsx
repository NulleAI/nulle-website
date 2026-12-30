import Link from "next/link";

import { Arrow } from "@/components/ui/Arrow";
import type { ServiceWithPage } from "@/lib/services";
import { engagement } from "@/lib/site";
import { serviceStructuredData } from "@/lib/structured-data";

import { SectionRows, type Section } from "./AnswerPage";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { Logo } from "./Logo";

type ServicePageProps = {
  service: ServiceWithPage;
  /** What we do, where, and what it costs, in a few sentences. */
  lead: string;
  sections: Section[];
  /** Turn off for a service with no published prices. */
  pricesLink?: boolean;
  /** The closing band: a short question, and what the consultation is for. */
  closing: { title: string; body: string };
};

/** The stages of a project, numbered. */
export function StepList({ steps }: { steps: { title: string; detail: string }[] }) {
  return (
    <ol className="list-decimal space-y-2.5 pl-5 marker:text-fg-mute">
      {steps.map((step) => (
        <li key={step.title} className="max-w-[62ch]">
          <strong className="font-medium text-fg">{step.title} </strong>
          {step.detail}
        </li>
      ))}
    </ol>
  );
}

/** Shared layout for service pages: what the service is, the detail, then how to start. */
export function ServicePage({ service, lead, sections, pricesLink = true, closing }: ServicePageProps) {
  return (
    <>
      <a href="#main" className="btn btn-primary btn-sm skip-link">
        Skip to content
      </a>
      <Header logo={<Logo priority />} />
      <main id="main">
        <div data-header-theme="light" className="theme-light">
          <div className="shell pb-[clamp(4rem,8vw,7rem)] pt-[clamp(8rem,14vw,12rem)]">
            <p className="label">{service.title}</p>
            <h1 className="mt-10 max-w-[20ch] text-[clamp(2.5rem,5.6vw,5.5rem)] leading-[0.98] tracking-[-0.045em]">
              {service.page.heading}
            </h1>

            <div className="mt-12 md:mt-16 md:grid md:grid-cols-12 md:gap-x-6">
              <p className="lead md:col-span-11 lg:col-span-9">{lead}</p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/#contact" className="btn btn-primary">
                Book a free consultation
                <Arrow />
              </Link>
              {pricesLink && (
                <Link href="/pricing" className="quiet-link">
                  See our prices
                </Link>
              )}
            </div>

            <div className="mt-16 md:mt-24">
              <SectionRows sections={sections} />
            </div>
          </div>
        </div>

        <section data-header-theme="dark" className="theme-dark">
          <div className="shell section-y grid gap-x-6 gap-y-8 md:grid-cols-12">
            <h2 className="title md:col-span-7">{closing.title}</h2>
            <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
              <p className="text-fg-soft">
                Start with a free {engagement.consultationMinutes}-minute consultation. {closing.body}
              </p>
              <Link href="/#contact" className="btn btn-primary mt-8">
                Book a free consultation
                <Arrow />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={serviceStructuredData(service)} />
    </>
  );
}
