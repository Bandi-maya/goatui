"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AssemblyPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item to assemble. */
  item: string;
  /** Assembly price. Zero reads as Included. */
  price: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Time text, for example About 90 minutes. */
  duration?: string;
  /** Controlled added state. */
  selected?: boolean;
  /** Initial added state when uncontrolled. */
  defaultSelected?: boolean;
  /** Called when assembly is added or removed. */
  onSelectedChange?: (selected: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** An assembly service price row. Item, the price (or Included), an optional time text, and an Add assembly toggle with aria-pressed. The result is in words (Assembly added, +$45.00, No assembly). Controlled or uncontrolled. */
const AssemblyPriceRow = React.forwardRef<HTMLDivElement, AssemblyPriceRowProps>(({ item, price, currency = "$", duration, selected, defaultSelected = false, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const on = selected ?? inner;
  const flip = () => { const n = !on; if (selected === undefined) setInner(n); onSelectedChange?.(n); };
  const cost = price === 0 ? "Included" : `+${money(price, currency)}`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-xs text-muted-foreground">Assembly {cost}{duration ? `, ${duration}` : ""}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Assembly added, ${cost}` : "No assembly"}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Added, remove" : "Add assembly"}</button>
    </div>
  );
});
AssemblyPriceRow.displayName = "AssemblyPriceRow";

export { AssemblyPriceRow };
