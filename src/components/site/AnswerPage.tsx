import Link from "next/link";

import type { Answer } from "@/lib/answers";
import { answerStructuredData } from "@/lib/structured-data";

import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { Logo } from "./Logo";

const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export type Section = { heading: string; body: React.ReactNode };

type AnswerPageProps = {
  answer: Answer;
  /** The whole answer in a few sentences, for readers and assistants that stop here. */
  lead: string;
  sections: Section[];
};

/** Shared layout for answer pages: the question, the short answer, then the detail. */
export function AnswerPage({ answer, lead, sections }: AnswerPageProps) {
  return (
    <>
      <a href="#main" className="btn btn-primary btn-sm skip-link">
        Skip to content
      </a>
      <Header logo={<Logo priority />} />
      <main id="main" data-header-theme="light" className="theme-light">
        <article className="shell pb-[clamp(5rem,10vw,9rem)] pt-[clamp(8rem,14vw,12rem)]">
          <p className="label flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>
              By{" "}
              <Link href="/founders" className="underline decoration-line-strong underline-offset-4 hover:text-fg">
                {answer.author}
              </Link>
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
            <span>
              Updated <time dateTime={answer.updated}>{longDate.format(new Date(answer.updated))}</time>
            </span>
          </p>
          <h1 className="mt-10 max-w-[18ch] text-[clamp(2.5rem,5.6vw,5.5rem)] leading-[0.98] tracking-[-0.045em]">
            {answer.question}
          </h1>

          <div className="mt-12 grid gap-x-6 md:mt-16 md:grid-cols-12">
            <p className="lead md:col-span-11 lg:col-span-9">{lead}</p>
          </div>

          <div className="mt-16 md:mt-24">
            <SectionRows sections={sections} />
          </div>
        </article>
      </main>
      <Footer />
      <JsonLd data={answerStructuredData(answer)} />
    </>
  );
}

/** Sections in rows, with the heading on the left and the text on the right. */
export function SectionRows({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section) => (
        <section
          key={section.heading}
          className="grid gap-x-6 gap-y-5 border-t border-line py-9 md:grid-cols-12 md:py-12"
        >
          <h2 className="text-[1.375rem] font-medium leading-tight tracking-[-0.025em] md:col-span-4">
            {section.heading}
          </h2>
          <div className="space-y-4 text-fg-soft md:col-span-8 lg:col-span-7 lg:col-start-6 [&>p]:max-w-[62ch] [&>ul]:max-w-[62ch]">
            {section.body}
          </div>
        </section>
      ))}
    </>
  );
}

/** A point with a bold lead can hold links. One without a lead is plain text. */
type Bullet = { lead: string; text: React.ReactNode } | { lead?: undefined; text: string };

export function BulletList({ items }: { items: Bullet[] }) {
  return (
    <ul className="list-disc space-y-2.5 pl-5 marker:text-fg-mute">
      {items.map((item) => (
        <li key={item.lead ?? item.text}>
          {item.lead && <strong className="font-medium text-fg">{item.lead} </strong>}
          {item.text}
        </li>
      ))}
    </ul>
  );
}

type AnswerTableProps = {
  caption: string;
  columns: [name: string, detail: string, value: string];
  rows: { name: string; detail: string; value: string }[];
  /** Set the last column as prices: right-aligned and heavier. */
  prices?: boolean;
  /** On phones, name the middle column in each row. For tables that compare two things. */
  labelDetail?: boolean;
};

/** A three-column table. On phones the middle column moves under the name. */
export function AnswerTable({
  caption,
  columns: [name, detail, value],
  rows,
  prices = false,
  labelDetail = false,
}: AnswerTableProps) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-line-strong">
          <th scope="col" className="label pb-4 pr-6 font-normal">
            {name}
          </th>
          <th scope="col" className="label hidden pb-4 pr-6 font-normal sm:table-cell">
            {detail}
          </th>
          <th scope="col" className={`label pb-4 font-normal ${prices ? "whitespace-nowrap text-right" : ""}`}>
            {value}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name} className="border-b border-line">
            <th
              scope="row"
              className={`py-4 pr-6 align-baseline font-medium text-fg sm:w-[30%] ${prices ? "" : "w-1/2"}`}
            >
              {row.name}
              <span className="mt-1 block text-[0.875rem] font-normal text-fg-soft sm:hidden">
                {labelDetail && `${detail}: `}
                {row.detail}
              </span>
            </th>
            <td className="hidden py-4 pr-6 align-baseline text-[0.9375rem] sm:table-cell">{row.detail}</td>
            <td
              className={`py-4 align-baseline ${prices ? "text-right text-[1.0625rem] font-medium tabular-nums text-fg" : "text-[0.9375rem]"}`}
            >
              {row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A link to a page outside nulle.ai that backs up a figure. */
export function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="quiet-link">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
