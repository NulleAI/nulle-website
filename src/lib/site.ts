import creatorCamIcon from "@/assets/apps/creatorcam.jpg";
import dreaIcon from "@/assets/apps/drea.png";
import spotbakkIcon from "@/assets/apps/spotbakk.jpg";
import wavelogsIcon from "@/assets/apps/wavelogs.jpg";

/**
 * Site-wide configuration.
 *
 * Nothing here is invented: contact details and the scheduling link only
 * appear on the site once the matching environment variable is set.
 */

function httpsUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function emailAddress(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? trimmed : null;
}

export const site = {
  name: "Nulle",
  tagline: "Nothing between you and intelligence.",
  description:
    "Nulle designs and builds intelligent solutions that simplify how businesses work: AI agents and automation, AI strategy, private AI, and custom software.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** Public contact address, shown in the contact section and footer when set. */
  contactEmail: emailAddress(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Nulle's Instagram profile, linked from the footer. */
  instagramUrl: "https://www.instagram.com/nulleai/",
  /** Public booking page (Cal.com, Calendly, etc.). Shown when set. */
  schedulingUrl: httpsUrl(process.env.NEXT_PUBLIC_SCHEDULING_URL),
} as const;

/**
 * Facts about the company, as Nulle states them. Used in the FAQ, the
 * structured data, and /llms.txt, so every place says the same thing.
 */
export const company = {
  legalName: "Nulle, LLC",
  /** Searchers and AI assistants often add "AI" to tell Nulle apart from similar names. */
  alternateName: "Nulle AI",
  foundingYear: "2025",
  basedIn: "Atlanta, Georgia",
  serves: "Atlanta and the Southeast",
  /** One line that says what Nulle is, for answers and summaries. */
  summary: "Nulle, LLC is an AI consulting and engineering company based in Atlanta, Georgia.",
} as const;

/** How working with Nulle begins, priced, and timed. */
export const engagement = {
  consultationMinutes: 20,
  typicalTimeline: "2 to 4 weeks",
} as const;

/** Nulle's postal address, shown in the footer and in structured data. */
export const address = {
  street: "1700 Northside Drive NW",
  unit: "Suite A7 PMB 1683",
  locality: "Atlanta",
  region: "GA",
  postalCode: "30318",
} as const;

/**
 * Nulle's own apps. The iOS apps are on the App Store (seller: Nulle, LLC);
 * DREA is a Mac app with its own site. Icons are local copies of each app's
 * artwork, so next/image optimizes them at build.
 */
export const apps = [
  {
    name: "CreatorCam",
    summary: "Records portrait and landscape video at the same time, in one tap.",
    platform: "iOS",
    url: "https://apps.apple.com/us/app/creatorcam-dual-video-record/id6761403032",
    icon: creatorCamIcon,
  },
  {
    name: "Wavelogs",
    summary: "Private voice notes, transcribed on device, with AI summaries and chat.",
    platform: "iOS",
    url: "https://apps.apple.com/us/app/wavelogs-ai-voice-notes/id6759880222",
    icon: wavelogsIcon,
  },
  {
    name: "Spotbakk",
    summary: "Turns a loan between friends into a repayment plan you both agree on.",
    platform: "iOS",
    url: "https://apps.apple.com/us/app/spotbakk-by-nulle/id6841777892",
    icon: spotbakkIcon,
  },
  {
    name: "DREA",
    summary: "Private AI for the Mac. Answers from your own documents, with sources.",
    platform: "macOS",
    url: "https://discoverdrea.ai/",
    icon: dreaIcon,
  },
] as const;

export const navigation = [
  { label: "Expertise", href: "/#expertise" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/#contact" },
] as const;

export const legalNavigation = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;
