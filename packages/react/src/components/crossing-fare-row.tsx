"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrossingFareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Departure time text. */
  departs: string;
  /** Arrival time text. */
  arrives: string;
  /** Crossing length text, for example 1 h 45 min. */
  duration: string;
  /** Route text, for example Harbour Quay to Island Pier. */
  route?: string;
  /** Fare per adult. */
  fare: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected state. */
  selected?: boolean;
  /** Initial selected state when uncontrolled. */
  defaultSelected?: boolean;
  /** Called when the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A crossing time and fare row. Departure and arrival, the crossing length, route, the adult fare and a Choose sailing toggle with aria-pressed, Selected in words. Controlled or uncontrolled. Times and fares are props. */
const CrossingFareRow = React.forwardRef<HTMLDivElement, CrossingFareRowProps>(({ departs, arrives, duration, route, fare, currency = "$", selected, defaultSelected = false, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const on = selected ?? inner;
  const flip = () => { const n = !on; if (selected === undefined) setInner(n); onSelectedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="text-sm font-semibold text-foreground">{departs} to {arrives}</p><p className="text-xs text-muted-foreground">{duration}{route ? `, ${route}` : ""}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{money(fare, currency)} per adult{on ? ", Selected" : ""}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Selected, undo" : "Choose sailing"}</button>
    </div>
  );
});
CrossingFareRow.displayName = "CrossingFareRow";

export { CrossingFareRow };
