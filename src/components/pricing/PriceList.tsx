"use client";

import Link from "next/link";
import { useState } from "react";

import { Arrow } from "@/components/ui/Arrow";
import { mobileAppCost, receptionistCost } from "@/lib/answers";
import {
  aiAssessment,
  aiReceptionist,
  backendAddOns,
  backendCore,
  careExtras,
  careIncludes,
  carePlans,
  categories,
  desktop,
  mobileBuilds,
  mobileIncludes,
  mobileKinds,
  priceLabel,
  usd,
  websites,
  yearlyCarePlan,
  type CategoryId,
  type PriceItem,
} from "@/lib/pricing";

/**
 * The price list: one summary row per service with its starting price,
 * each opening in place to show every price. The rows are native
 * <details>, so every price is in the HTML for search engines and AI
 * assistants, works without JavaScript, and is found by find-in-page.
 * JavaScript adds "Expand all" and the mobile build switch.
 */
export function PriceList({ consultationMinutes }: { consultationMinutes: number }) {
  const [open, setOpen] = useState<ReadonlySet<CategoryId>>(() => new Set<CategoryId>(["mobile"]));
  const allOpen = categories.every((category) => open.has(category.id));

  const setSection = (id: CategoryId, isOpen: boolean) =>
    setOpen((current) => {
      if (current.has(id) === isOpen) return current;
      const next = new Set(current);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });

  const panels: Record<CategoryId, React.ReactNode> = {
    websites: <PriceRows items={websites} />,
    mobile: <MobilePrices />,
    desktop: <PriceRows items={desktop} />,
    backend: <PriceRows items={[backendCore, ...backendAddOns]} />,
    care: <CarePlans />,
    ai: <AiServices consultationMinutes={consultationMinutes} />,
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-6 border-b border-line-strong pb-3">
        <h2 className="label">Services and starting prices</h2>
        <button
          type="button"
          className="link"
          onClick={() => setOpen(allOpen ? new Set() : new Set(categories.map((category) => category.id)))}
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {categories.map((category) => (
        <details
          key={category.id}
          id={`pricing-${category.id}`}
          className="group/row border-b border-line"
          open={open.has(category.id)}
          onToggle={(event) => setSection(category.id, event.currentTarget.open)}
        >
          <summary className="group/summary grid cursor-pointer list-none grid-cols-[2.5rem_minmax(0,1fr)_2.75rem] items-center gap-x-6 gap-y-3 py-7 md:grid-cols-[3.5rem_minmax(0,4fr)_minmax(0,5fr)_minmax(0,2fr)_2.75rem] md:py-8 [&::-webkit-details-marker]:hidden">
            <span className="label">{category.index}</span>
            <h3 className="text-[clamp(1.625rem,2.4vw,2.25rem)] leading-[1.05] tracking-[-0.035em]">
              {category.title}
            </h3>
            <span className="col-span-2 col-start-2 row-start-2 text-[1rem] leading-normal text-fg-soft md:col-span-1 md:col-start-auto md:row-start-auto">
              {category.summary}
            </span>
            <span className="col-span-2 col-start-2 row-start-3 md:col-span-1 md:col-start-auto md:row-start-auto md:text-right">
              <span className="label block">From</span>
              <span className="mt-2 block text-[1.75rem] font-medium leading-none tracking-[-0.03em] tabular-nums">
                {usd(category.from)}
                {"unit" in category && (
                  <>
                    {" "}
                    <span className="whitespace-nowrap text-[0.9375rem] font-normal tracking-normal text-fg-mute">
                      {category.unit}
                    </span>
                  </>
                )}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="col-start-3 row-start-1 flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-hover/summary:bg-fg group-hover/summary:text-bg md:col-start-auto md:row-start-auto"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M2 8h12" />
                <path d="M8 2v12" className="transition-opacity duration-300 group-open/row:opacity-0" />
              </svg>
            </span>
          </summary>
          <div className="pb-12 md:pl-20">{panels[category.id]}</div>
        </details>
      ))}
    </div>
  );
}

function PriceRows({ items }: { items: PriceItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.name}
          className="grid gap-x-6 gap-y-1 border-t border-line py-5 md:grid-cols-12 md:items-baseline"
        >
          <span className="font-medium md:col-span-4">{item.name}</span>
          <span className="text-[0.9375rem] text-fg-soft md:col-span-5">{item.detail}</span>
          <span className="font-medium tabular-nums md:col-span-3 md:text-right">{priceLabel(item)}</span>
        </li>
      ))}
    </ul>
  );
}

function MobilePrices() {
  const [buildId, setBuildId] = useState(mobileBuilds[0].id);
  const build = mobileBuilds.find((candidate) => candidate.id === buildId) ?? mobileBuilds[0];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line py-5 noscript:hidden">
        <div>
          <p className="label">How it&rsquo;s built</p>
          <p className="mt-2.5 text-[0.9375rem] text-fg-soft" aria-live="polite">
            {build.note}
          </p>
        </div>
        <div
          role="group"
          aria-label="How the app is built"
          className="segmented max-sm:w-full max-sm:flex-col max-sm:rounded-3xl"
        >
          {mobileBuilds.map((candidate) => (
            <button
              key={candidate.id}
              type="button"
              className="segmented-option max-sm:justify-center"
              aria-pressed={candidate.id === build.id}
              onClick={() => setBuildId(candidate.id)}
            >
              {candidate.label}
            </button>
          ))}
        </div>
      </div>

      {/* Every build's table is in the HTML. The switch shows one; without JavaScript, all of them show. */}
      {mobileBuilds.map((candidate) => (
        <div key={candidate.id} className={candidate.id === build.id ? undefined : "hidden noscript:block"}>
          <p className="hidden pt-6 text-[0.9375rem] text-fg-soft noscript:block">{candidate.note}</p>
          <table className="w-full border-collapse text-left tabular-nums">
            <caption className="sr-only">Mobile app prices, {candidate.label}</caption>
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="label py-4 pr-4 font-normal sm:w-[26%]">
                  Type of app
                </th>
                <th scope="col" className="label hidden py-4 pr-4 font-normal sm:table-cell">
                  How it works
                </th>
                <th scope="col" className="label py-4 text-right font-normal sm:w-[22%]">
                  {candidate.label}
                </th>
              </tr>
            </thead>
            <tbody>
              {mobileKinds.map((kind) => (
                <tr key={kind.id} className="border-b border-line">
                  <th scope="row" className="py-4 pr-4 align-baseline font-medium">
                    {kind.name}
                    <span className="mt-1 block text-[0.875rem] font-normal text-fg-soft sm:hidden">{kind.detail}</span>
                  </th>
                  <td className="hidden py-4 pr-4 align-baseline text-[0.9375rem] text-fg-soft sm:table-cell">
                    {kind.detail}
                  </td>
                  <td className="py-4 text-right align-baseline text-[1.25rem] font-medium">
                    {usd(candidate.prices[kind.id])}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <p className="mt-5 max-w-[80ch] text-[0.9375rem] text-fg-mute">
        Thin clients and hybrids also need the Backend core ({usd(backendCore.price)}). {mobileIncludes}
      </p>
      <p className="mt-4 text-[1rem]">
        <Link href={mobileAppCost.path} className="quiet-link">
          What a mobile app costs, with examples
        </Link>
      </p>
    </div>
  );
}

function CarePlans() {
  return (
    <div>
      <ul className="grid gap-x-6 md:grid-cols-2">
        {carePlans.map((plan) => (
          <li key={plan.name} className="border-t border-line-strong pb-8 pr-6 pt-7">
            <h4 className="text-[1.25rem] font-medium leading-tight tracking-[-0.02em]">{plan.name}</h4>
            <p className="mt-4 text-[2.75rem] font-medium leading-none tracking-[-0.04em] tabular-nums">
              {usd(plan.price)}
              <span className="text-[1rem] font-normal tracking-normal text-fg-mute"> {plan.unit}</span>
            </p>
            <Points items={plan.points} />
          </li>
        ))}
      </ul>

      {/* The yearly plan, set apart from the monthly prices. */}
      <div className="theme-stone flex flex-wrap items-center justify-between gap-x-12 gap-y-4 rounded-xl px-6 py-7 md:px-8">
        <div className="min-w-0 flex-[1_1_18rem]">
          <h4 className="text-[1.125rem] font-medium leading-snug tracking-[-0.02em]">Don&rsquo;t need a monthly plan?</h4>
          <p className="mt-1.5 max-w-[62ch] text-[1rem] leading-normal text-fg-soft">{yearlyCarePlan.detail}</p>
        </div>
        <p className="text-[1.125rem] font-medium tabular-nums">
          {usd(yearlyCarePlan.price)} once {yearlyCarePlan.unit}
        </p>
      </div>

      <h4 className="label pb-4 pt-8">Add to any plan</h4>
      <PriceRows items={careExtras} />
      <p className="mt-5 max-w-[80ch] text-[0.9375rem] text-fg-mute">{careIncludes}</p>
    </div>
  );
}

function AiServices({ consultationMinutes }: { consultationMinutes: number }) {
  return (
    <div>
      <ul className="grid gap-x-6 md:grid-cols-2">
        <li className="border-t border-line-strong pb-8 pr-6 pt-7">
          <StartingPrice name={aiReceptionist.name} price={aiReceptionist.setup} note="setup, paid once" />
          <Points items={aiReceptionist.points} />
          <p className="mt-6 text-[1.25rem] font-medium leading-tight tracking-[-0.02em] tabular-nums">
            Then from {usd(aiReceptionist.monthly)}
            <span className="text-[1rem] font-normal tracking-normal text-fg-mute"> a month</span>
          </p>
          <p className="mt-2 max-w-[48ch] text-[1rem] text-fg-soft">{aiReceptionist.monthlyDetail}</p>
          <p className="mt-4 text-[1rem]">
            <Link href={receptionistCost.path} className="quiet-link">
              What an AI receptionist costs, compared
            </Link>
          </p>
        </li>
        <li className="border-t border-line-strong pb-8 pr-6 pt-7">
          <StartingPrice name={aiAssessment.name} price={aiAssessment.price} note="paid once" />
          <Points items={aiAssessment.points} />
        </li>
      </ul>

      {/* Everything without a published price, and the way to get one. */}
      <div className="theme-stone flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-xl px-6 py-7 md:px-8">
        <div className="min-w-0 flex-[1_1_18rem]">
          <h4 className="text-[1.125rem] font-medium leading-snug tracking-[-0.02em]">Need something else?</h4>
          <p className="mt-1.5 max-w-[62ch] text-[1rem] leading-normal text-fg-soft">
            Private AI and other AI projects are quoted after a free {consultationMinutes}-minute consultation. So are
            assessments for larger teams, and receptionists that need more systems, a second language, or healthcare or
            legal calls.
          </p>
        </div>
        <Link href="/#contact" className="btn btn-primary">
          Book a free consultation
          <Arrow />
        </Link>
      </div>
    </div>
  );
}

function StartingPrice({ name, price, note }: { name: string; price: number; note: string }) {
  return (
    <>
      <h4 className="text-[1.25rem] font-medium leading-tight tracking-[-0.02em]">{name}</h4>
      <p className="label mt-4">From</p>
      <p className="mt-2 text-[2.75rem] font-medium leading-none tracking-[-0.04em] tabular-nums">
        {usd(price)}
        <span className="text-[1rem] font-normal tracking-normal text-fg-mute"> {note}</span>
      </p>
    </>
  );
}

function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-1 text-[1rem] text-fg-soft">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
