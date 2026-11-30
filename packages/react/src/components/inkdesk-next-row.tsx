"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskNextRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Artists with their next free day. */
  artists: InkdeskArtist[];
}

export interface InkdeskArtist {
  id: string;
  /** Artist as written. */
  name: string;
  /** Next free date as written, for example 12 Dec. Leave out when booked out. */
  nextFree?: string;
  /** Days until the next free date. Leave out when booked out. */
  days?: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A next free day row. Each artist with the next free date in words (Next free 12 Dec, in 9 days, Free today, or Booked out with a dashed frame) and a mark, and a line that names the soonest (Soonest: Ana Reyes, in 3 days, or Everyone booked out). Dates and day counts are props from the diary, nothing is booked. */
const InkdeskNextRow = React.forwardRef<HTMLDivElement, InkdeskNextRowProps>(({ artists, className, ...props }, ref) => {
  const open = artists.filter((a) => a.days !== undefined).sort((a, b) => (a.days ?? 0) - (b.days ?? 0));
  const first = open[0];
  const when = (d: number) => (d === 0 ? "today" : `in ${plural(d, "day")}`);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {artists.map((a) => { const free = a.days !== undefined; return (
          <li key={a.id} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card p-3", free ? "border-border" : "border-dashed border-border")}>
            <span className="text-sm font-semibold text-foreground">{a.name}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{free ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{!free ? "Booked out" : a.days === 0 ? "Free today" : `Next free ${a.nextFree}, ${when(a.days ?? 0)}`}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{first ? `Soonest: ${first.name}, ${when(first.days ?? 0)}` : "Everyone booked out"}</p>
    </div>
  );
});
InkdeskNextRow.displayName = "InkdeskNextRow";

export { InkdeskNextRow };
