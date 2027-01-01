import type { Metadata } from "next";

import { AnswerTable, BulletList, SourceLink } from "@/components/site/AnswerPage";
import { ServicePage, StepList } from "@/components/site/ServicePage";
import { pageMetadata } from "@/lib/metadata";
import { privateAiService } from "@/lib/services";
import { apps, engagement } from "@/lib/site";

export const metadata: Metadata = pageMetadata(privateAiService.page);

const comparison = [
  {
    name: "Where your information goes",
    detail: "To the company that runs the chatbot, under its terms",
    value: "An environment you control",
  },
  { name: "What it answers from", detail: "General knowledge and the web", value: "Documents you’ve approved" },
  { name: "Who can use it", detail: "Anyone with an account", value: "People you choose, with the access you set" },
  { name: "Checking an answer", detail: "It may not show a source", value: "The answer links to its source" },
];

const drea = apps.find((app) => app.name === "DREA")!;
const wavelogs = apps.find((app) => app.name === "Wavelogs")!;

/** The private AI service. Quoted per project, so it lists no prices. */
export default function PrivateAiPage() {
  return (
    <ServicePage
      service={privateAiService}
      lead="We build AI assistants that work with your own knowledge, in an environment you control. They’re designed for teams that handle confidential information, such as law firms and healthcare practices. We’re based in Atlanta and work with businesses across the Southeast."
      pricesLink={false}
      sections={[
        {
          heading: "What we build",
          body: (
            <BulletList
              items={[
                {
                  lead: "Private AI assistants.",
                  text: "Your team asks a question in plain words and gets an answer from documents you’ve approved, with a link to the source.",
                },
                {
                  lead: "Internal knowledge systems.",
                  text: "Policies, procedures and templates are kept in one place your team can search.",
                },
                {
                  lead: "Controlled AI deployments.",
                  text: "You decide which tools are allowed, who can use them and what they can reach.",
                },
              ]}
            />
          ),
        },
        {
          heading: "What teams use it for",
          body: (
            <>
              <BulletList
                items={[
                  {
                    lead: "Finding answers.",
                    text: "Look something up in your own policies, guides and records, without searching folder by folder.",
                  },
                  {
                    lead: "Reviewing long documents.",
                    text: "Get a summary of a contract or record, with the sections that need a closer look.",
                  },
                  {
                    lead: "Drafting paperwork.",
                    text: "Turn rough notes into a first draft of a letter, report or visit summary.",
                  },
                ]}
              />
              <p>Someone on your team checks each summary and draft before it&rsquo;s used.</p>
            </>
          ),
        },
        {
          heading: "Where it runs",
          body: (
            <>
              <p>You choose, and we can set up either one.</p>
              <BulletList
                items={[
                  { lead: "On your own hardware.", text: "The system runs on machines you own." },
                  { lead: "In your private cloud account.", text: "The system runs in a cloud account in your name." },
                ]}
              />
            </>
          ),
        },
        {
          heading: "How it differs from a public chatbot",
          body: (
            <AnswerTable
              caption="A public chatbot and private AI, compared"
              columns={["Question", "Public chatbot", "Private AI"]}
              rows={comparison}
              labelDetail
            />
          ),
        },
        {
          heading: "For law firms",
          body: (
            <p>
              Start with your own procedures, templates and policies, before any client files. Staff can find the right
              form or rule without asking a colleague. A lawyer still checks anything that leaves the firm.
            </p>
          ),
        },
        {
          heading: "For healthcare practices",
          body: (
            <p>
              Start with documents that hold no patient information, such as office policies, intake guides and
              training material. If a system will handle patient information, we sign a business associate agreement
              with you first.
            </p>
          ),
        },
        {
          heading: "What every setup has",
          body: (
            <BulletList
              items={[
                {
                  lead: "Access rules.",
                  text: "If someone can’t open a file today, they won’t get answers from it.",
                },
                { lead: "Secure sign-in.", text: "Your team signs in with a second step." },
                { lead: "A record of use.", text: "You can see who asked what." },
                { lead: "Guardrails.", text: "Limits on how the AI can be used help keep your information safe." },
                {
                  lead: "Clean documents.",
                  text: "Old and conflicting versions come out before launch, because they lead to wrong answers.",
                },
              ]}
            />
          ),
        },
        {
          heading: "How a project runs",
          body: (
            <StepList
              steps={[
                {
                  title: `Free ${engagement.consultationMinutes}-minute consultation.`,
                  detail: "You don’t need to share any confidential details.",
                },
                { title: "Itemized quote.", detail: "You get a fixed price for each part before work starts." },
                {
                  title: "A small first version.",
                  detail: "One team, one set of documents, and a list of real questions to test it with.",
                },
                { title: "Wider use.", detail: "We add people and documents once the answers hold up." },
              ]}
            />
          ),
        },
        {
          heading: "What it costs",
          body: (
            <p>
              Private AI projects are quoted after the consultation. The price depends on where the system runs, how
              many people use it, and how many documents and systems it connects to.
            </p>
          ),
        },
        {
          heading: "What private AI can’t promise",
          body: (
            <p>
              It can still misread a document, so people need to check what matters. It also doesn&rsquo;t make a
              business compliant by itself. That depends on how the system is set up, used and managed.
            </p>
          ),
        },
        {
          heading: "Our own work",
          body: (
            <>
              <p>We make two private AI products of our own.</p>
              <BulletList
                items={[
                  {
                    lead: "For documents.",
                    text: (
                      <>
                        <SourceLink href={drea.url}>DREA</SourceLink> is a Mac app that answers questions from your
                        documents on the computer itself, with links back to the source. If you choose to use an outside
                        AI such as Claude or ChatGPT, it&rsquo;s designed to take out personal and confidential details
                        first.
                      </>
                    ),
                  },
                  {
                    lead: "For voice notes.",
                    text: (
                      <>
                        <SourceLink href={wavelogs.url}>Wavelogs</SourceLink> turns speech into text on the phone
                        itself, without uploading the audio. You can ask questions across your recordings, and each
                        answer takes you back to the moment it came from.
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
      ]}
      closing={{
        title: "What does your team need to look up?",
        body: "We’ll talk through which documents to start with, and where the system should run.",
      }}
    />
  );
}
