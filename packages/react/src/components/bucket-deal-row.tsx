"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BucketDealRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bucket name. */
  name: string;
  /** Bucket price. */
  price: number;
  /** Items to choose from. */
  choices: string[];
  /** How many choices the bucket includes. */
  pick: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled chosen items. */
  selected?: string[];
  /** Initial chosen items when uncontrolled. */
  defaultSelected?: string[];
  /** Called with the chosen items. */
  onSelectedChange?: (items: string[]) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A food and drink bucket row. Name and price, a checkbox list of choices with a limit of pick items, and the count in words (Pick 3, 1 of 3 chosen, Bucket full). Once full, the other choices are disabled. Controlled or uncontrolled. */
const BucketDealRow = React.forwardRef<HTMLDivElement, BucketDealRowProps>(({ name, price, choices, pick, currency = "$", selected, defaultSelected = [], onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultSelected);
  const cur = selected ?? inner;
  const full = cur.length >= pick;
  const flip = (c: string) => {
    const n = cur.includes(c) ? cur.filter((x) => x !== c) : full ? cur : [...cur, c];
    if (selected === undefined) setInner(n);
    onSelectedChange?.(n);
  };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", full ? "border-success" : cur.length > 0 ? "border-primary" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{name}</p><p className="text-sm font-semibold text-foreground">{money(price, currency)}</p></div>
      <p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{full && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{full ? "Bucket full" : cur.length === 0 ? `Pick ${pick}` : `${cur.length} of ${pick} chosen`}</p>
      <div role="group" aria-label={`${name} choices`} className="mt-1.5 flex flex-wrap gap-1.5">
        {choices.map((c) => {
          const on = cur.includes(c);
          return <button key={c} type="button" role="checkbox" aria-checked={on} disabled={!on && full} onClick={() => flip(c)} className={cn("inline-flex min-h-10 items-center gap-1 rounded-md border-2 px-3 text-xs transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary font-semibold text-foreground" : "border-border text-muted-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{c}</button>;
        })}
      </div>
    </div>
  );
});
BucketDealRow.displayName = "BucketDealRow";

export { BucketDealRow };
