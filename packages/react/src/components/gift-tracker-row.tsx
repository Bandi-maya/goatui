"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GiftTrackerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** What the gift is. */
  gift: string;
  /** Who gave it. */
  from: string;
  /** Opened and noted down. */
  noted?: boolean;
  defaultNoted?: boolean;
  onNotedChange?: (noted: boolean) => void;
}

/** A gift tracker row. The gift and who gave it, and a checkbox button for Noted down. Noted rows say Noted for the thank you card in words and show a tick, unnoted rows say Not opened yet and have a dashed frame. */
const GiftTrackerRow = React.forwardRef<HTMLDivElement, GiftTrackerRowProps>(({ gift, from, noted, defaultNoted = false, onNotedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultNoted);
  const on = noted ?? inner;
  const flip = () => { if (noted === undefined) setInner(!on); onNotedChange?.(!on); };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="checkbox" aria-checked={on} onClick={flip} className={cn("flex min-h-14 w-full items-center gap-3 rounded-md border-2 bg-card px-3 py-2 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-foreground" : "border-dashed border-border")}>
        <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2 border-foreground", on && "bg-foreground text-background")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
        <span className="min-w-0 flex-1">
          <span className="block break-words text-sm font-semibold text-foreground">{gift}</span>
          <span className="block text-xs text-muted-foreground">From {from}</span>
        </span>
        <span className="text-right text-xs font-semibold text-foreground">{on ? "Noted for thank you" : "Not opened yet"}</span>
      </button>
    </div>
  );
});
GiftTrackerRow.displayName = "GiftTrackerRow";

export { GiftTrackerRow };
