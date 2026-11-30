"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryCabin {
  id: string;
  /** Label, for example 4012 or Seat 22C. */
  label: string;
  /** Beds in a cabin, or zero for a seat. */
  beds?: number;
  /** Whether it is taken. */
  taken?: boolean;
}

export interface FerryCabinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Deck name, for example Deck 4. */
  deck: string;
  /** Cabins or seats on the deck. */
  options: FerryCabin[];
  /** Controlled picked id. */
  selected?: string;
  /** Initial picked id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the picked id. */
  onSelectedChange?: (id: string) => void;
}

/** A cabin or seat row. A grid of the cabins or seats on a deck. Taken ones are disabled with a dashed frame and the word Taken, the picked one takes a primary frame and a mark. The pick is written out (Cabin 4012, 2 beds, Deck 4). Availability is a prop. */
const FerryCabinRow = React.forwardRef<HTMLDivElement, FerryCabinRowProps>(({ deck, options, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string | undefined>(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); onSelectedChange?.(id); };
  const ch = options.find((o) => o.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{deck}</p>
      <div role="group" aria-label={deck} className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((o) => { const on = o.id === cur; return (
          <button key={o.id} type="button" disabled={o.taken} aria-pressed={on} onClick={() => pick(o.id)} className={cn("flex min-h-10 flex-col items-start rounded-md border-2 bg-card px-2 py-1 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60", o.taken ? "border-dashed border-border" : on ? "border-primary" : "border-border")}>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{o.label}</span>
            <span className="text-xs text-muted-foreground">{o.taken ? "Taken" : o.beds ? `${o.beds} ${o.beds === 1 ? "bed" : "beds"}` : "Seat"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ch ? `${ch.beds ? "Cabin" : "Seat"} ${ch.label}${ch.beds ? `, ${ch.beds} ${ch.beds === 1 ? "bed" : "beds"}` : ""}, ${deck}` : "Nothing picked"}</p>
    </div>
  );
});
FerryCabinRow.displayName = "FerryCabinRow";

export { FerryCabinRow };
