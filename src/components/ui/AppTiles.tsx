import Image from "next/image";

import { apps } from "@/lib/site";

import { Arrow } from "./Arrow";

/** Nulle's own apps, one tile each, linked to the App Store or the app's own site. The caller sets the columns. */
export function AppTiles({ className }: { className: string }) {
  return (
    <ul className={className}>
      {apps.map((app) => (
        <li key={app.name}>
          <a href={app.url} target="_blank" rel="noreferrer" className="app-tile h-full">
            <Image src={app.icon} alt="" width={56} height={56} sizes="56px" className="app-tile-icon" />
            <span className="min-w-0 flex-1">
              <span className="block font-medium tracking-[-0.015em]">{app.name}</span>
              <span className="mt-0.5 block text-[0.8125rem] leading-snug text-fg-mute">{app.summary}</span>
            </span>
            <Arrow direction="up-right" />
            <span className="sr-only">{app.platform === "iOS" && " on the App Store"} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
