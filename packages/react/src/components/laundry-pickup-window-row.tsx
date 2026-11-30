"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LaundryPickupWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Day text, for example Tue 9 Sep. */
  day: string;
  /** Window text, for example 08:00 to 10:00. */
  window: string;
  /** Address or pickup point. */
  where: string;
  /** Whether the window is full. */
  full?: boolean;
  /** Controlled selected state. */
  selected?: boolean;
  /** Initial selected state when uncontrolled. */
  defaultSelected?: boolean;
  /** Called when the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
}

/** A laundry pickup slot row. Day, window and pickup point, the state in words (Open, Full, Selected) with a frame from the primary and plain tokens, and a Choose window toggle that is disabled when full. Controlled or uncontrolled. */
const LaundryPickupWindowRow = React.forwardRef<HTMLDivElement, LaundryPickupWindowRowProps>(({ day, window: win, where, full = false, selected, defaultSelected = false, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const on = !full && (selected ?? inner);
  const flip = () => { const n = !on; if (selected === undefined) setInner(n); onSelectedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{day}, {win}</p><p className="text-xs text-muted-foreground">{where}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{full ? "Full" : on ? "Selected" : "Open"}</p></div>
      <button type="button" aria-pressed={on} disabled={full} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Selected, undo" : "Choose window"}</button>
    </div>
  );
});
LaundryPickupWindowRow.displayName = "LaundryPickupWindowRow";

export { LaundryPickupWindowRow };
