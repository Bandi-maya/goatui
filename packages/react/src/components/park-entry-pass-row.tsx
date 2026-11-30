"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ParkEntryPassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Park name. */
  park: string;
  /** Pass type text, for example Day pass, 1 vehicle. */
  passType: string;
  /** Valid until text, for example 15 Jun. */
  validUntil: string;
  /** Days left on the pass. Zero or negative means it has run out. Supplied by the parent. */
  daysLeft: number;
  /** Called when Show pass is pressed. */
  onShow?: () => void;
}

/** A park entry pass row. Park and pass type, a state in words (Valid until 15 Jun, Expires in 1 day, Expired) with a coloured frame from the success, warning and destructive tokens, and a Show pass button while valid. */
const ParkEntryPassRow = React.forwardRef<HTMLDivElement, ParkEntryPassRowProps>(({ park, passType, validUntil, daysLeft, onShow, className, ...props }, ref) => {
  const dead = daysLeft <= 0, soon = !dead && daysLeft <= 2;
  const word = dead ? "Expired" : soon ? `Expires in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}` : `Valid until ${validUntil}`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", dead ? "border-destructive" : soon ? "border-warning" : "border-success", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{park}</p><p className="text-xs text-muted-foreground">{passType}</p><p role="status" className="mt-1 text-xs font-semibold text-foreground">{word}</p></div>
      {!dead && <button type="button" onClick={onShow} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Show pass</button>}
    </div>
  );
});
ParkEntryPassRow.displayName = "ParkEntryPassRow";

export { ParkEntryPassRow };
