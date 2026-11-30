"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type VisitorState = "expected" | "arrived" | "left";

export interface VisitorCheckInRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  visitor: string;
  company?: string;
  host: string;
  /** Expected time text, for example 10:30. */
  time: string;
  state: VisitorState;
  onCheckIn?: () => void;
  onCheckOut?: () => void;
}

const WORD: Record<VisitorState, string> = { expected: "Expected", arrived: "In the building", left: "Left" };
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A visitor on the day's list. Time, name, who they are seeing, and the state in words with a mark: open circle for Expected, tick for In the building, arrow out for Left. Check in and Check out buttons show for the states they fit. */
const VisitorCheckInRow = React.forwardRef<HTMLLIElement, VisitorCheckInRowProps>(({ visitor, company, host, time, state, onCheckIn, onCheckOut, className, ...props }, ref) => (
  <li ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border border-border bg-card p-3", state === "left" && "opacity-70", className)} {...props}>
    <span className="w-12 shrink-0 text-xs font-semibold tabular-nums text-foreground">{time}</span>
    <div className="min-w-0 flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{visitor}{company && <span className="font-normal text-muted-foreground">, {company}</span>}</p>
      <p className="flex items-center gap-1 text-xs text-muted-foreground">
        <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{state === "expected" ? <circle cx="10" cy="10" r="6" /> : state === "arrived" ? <path d="M4 10.5l4 4 8-9" /> : <path d="M4 10h11M11 6l4 4-4 4" />}</svg>
        <span className="font-semibold text-foreground">{WORD[state]}</span> to see {host}
      </p>
    </div>
    {state === "expected" && onCheckIn && <button type="button" aria-label={`Check in ${visitor}`} onClick={onCheckIn} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Check in</button>}
    {state === "arrived" && onCheckOut && <button type="button" aria-label={`Check out ${visitor}`} onClick={onCheckOut} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>Check out</button>}
  </li>
));
VisitorCheckInRow.displayName = "VisitorCheckInRow";

export { VisitorCheckInRow };
