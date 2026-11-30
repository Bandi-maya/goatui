"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayMoveUpRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Room the child is in now. */
  from: string;
  /** Room the child moves to. */
  to: string;
  /** Move date as written. */
  date: string;
  /** Days until the move, from the setting. */
  daysLeft: number;
  /** Settling visits done. */
  visitsDone: number;
  /** Settling visits planned. */
  visitsTotal: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A room move row. The room now and the room after with a chevron between, the move date and days left in words, one dot for each planned settling visit (done ones solid), and a line (2 of 3 settling visits done). The dates and visits are props from the setting, nothing is arranged here. */
const PlayMoveUpRow = React.forwardRef<HTMLDivElement, PlayMoveUpRowProps>(({ from, to, date, daysLeft, visitsDone, visitsTotal, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><span>{from}</span><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg><span>{to}</span></p>
    <p className="text-xs text-muted-foreground">Moves {date}, {daysLeft > 0 ? `in ${plural(daysLeft, "day")}` : daysLeft === 0 ? "today" : "done"}</p>
    <div aria-hidden className="mt-2 flex gap-1">{Array.from({ length: visitsTotal }, (_, i) => <span key={i} className={cn("block h-3 w-3 rounded-full border-2 border-foreground", i < visitsDone ? "bg-foreground" : "bg-card")} />)}</div>
    <p role="status" className="mt-1 text-xs font-semibold text-foreground">{visitsDone} of {plural(visitsTotal, "settling visit")} done</p>
  </div>
));
PlayMoveUpRow.displayName = "PlayMoveUpRow";

export { PlayMoveUpRow };
