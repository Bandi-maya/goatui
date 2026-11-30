"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentSeasonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tent as written, for example Ridge 3. */
  name: string;
  /** Season rating of the tent from 1 to 4. */
  rating: number;
  /** Season rating the trip lists from 1 to 4. */
  listed: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A season rating row. Four cells, solid up to the tent's rating, with a ring on the rating the trip lists, and the state in words (Rated 3 of 4, trip lists 2, meets the rating, or Rated 2 of 4, trip lists 4, below the rating). The frame turns to the warning token when below. Ratings are props from the shop, nothing is advised. */
const TentSeasonRow = React.forwardRef<HTMLDivElement, TentSeasonRowProps>(({ name, rating, listed, className, ...props }, ref) => {
  const ok = rating >= listed;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{name}</p>
      <div aria-hidden className="mt-2 flex gap-1">{[1, 2, 3, 4].map((n) => <span key={n} className={cn("flex h-7 w-10 items-center justify-center rounded-md border-2 text-xs font-semibold", n <= rating ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-muted-foreground", n === listed && "ring-2 ring-foreground ring-offset-2 ring-offset-card")}>{n}</span>)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`Rated ${rating} of 4, trip lists ${listed}, ${ok ? "meets" : "below"} the rating`}</p>
    </div>
  );
});
TentSeasonRow.displayName = "TentSeasonRow";

export { TentSeasonRow };
