"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AlterationPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Service name, for example Shorten trouser hem. */
  service: string;
  /** Price. */
  price: number;
  /** Currency symbol. */
  currency?: string;
  /** Turnaround text, for example 3 days. */
  turnaround?: string;
  /** Controlled added state. */
  added?: boolean;
  /** Initial added state when uncontrolled. */
  defaultAdded?: boolean;
  /** Called when the added state changes. */
  onAddedChange?: (added: boolean) => void;
}

/** An alteration price list row. Service, price and turnaround, and an Add to ticket toggle that shows Added with a mark. Controlled or uncontrolled. */
const AlterationPriceRow = React.forwardRef<HTMLDivElement, AlterationPriceRowProps>(({ service, price, currency = "", turnaround, added, defaultAdded = false, onAddedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultAdded);
  const on = added ?? inner;
  const flip = () => { const n = !on; if (added === undefined) setInner(n); onAddedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{service}</p><p className="text-xs text-muted-foreground">{currency}{price.toFixed(2)}{turnaround ? `, ${turnaround}` : ""}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="inline-flex items-center gap-1 min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Added" : "Add to ticket"}</button>
    </div>
  );
});
AlterationPriceRow.displayName = "AlterationPriceRow";

export { AlterationPriceRow };
