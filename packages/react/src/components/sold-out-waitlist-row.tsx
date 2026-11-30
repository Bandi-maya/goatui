"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SoldOutWaitlistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Item name. */
  item: string;
  /** When it is next baked, for example Back Saturday. */
  back: string;
  /** Place in line once on the waitlist, from 1. */
  position?: number;
  onJoin?: () => void;
  onLeave?: () => void;
}

const ord = (n: number) => { const s = ["th", "st", "nd", "rd"]; const v = n % 100; return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`; };

/** A sold out waitlist row. The item, Sold out in words with a dashed frame, when it is back, and a Join waitlist button. Once on the list it says what place you are in and offers Leave waitlist. */
const SoldOutWaitlistRow = React.forwardRef<HTMLDivElement, SoldOutWaitlistRowProps>(({ item, back, position, onJoin, onLeave, className, ...props }, ref) => {
  const on = position !== undefined;
  return (
    <div ref={ref} className={cn("flex items-center justify-between gap-3 rounded-md border-2 border-dashed border-border bg-card px-3 py-2.5", on && "border-foreground", className)} {...props}>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{item}</p>
        <p className="text-xs text-muted-foreground">{on ? `On the waitlist, ${ord(position as number)} in line` : `Sold out. ${back}`}</p>
      </div>
      {on ? <button type="button" onClick={onLeave} className="shrink-0 inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Leave waitlist</button> : <button type="button" onClick={onJoin} className="shrink-0 inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Join waitlist</button>}
    </div>
  );
});
SoldOutWaitlistRow.displayName = "SoldOutWaitlistRow";

export { SoldOutWaitlistRow };
