"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HaulAwayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Old item to take away. */
  item: string;
  /** Fee. Zero reads as No fee. */
  fee: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Note from the store, for example Must be emptied first. */
  note?: string;
  /** Controlled requested state. */
  checked?: boolean;
  /** Initial requested state when uncontrolled. */
  defaultChecked?: boolean;
  /** Called when the request changes. */
  onCheckedChange?: (checked: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** An old item haul away row. A checkbox row with the old item, the fee and a store note, and the state in words (Haul away requested, Not requested) with a mark. Controlled or uncontrolled. */
const HaulAwayRow = React.forwardRef<HTMLDivElement, HaulAwayRowProps>(({ item, fee, currency = "$", note, checked, defaultChecked = false, onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const flip = () => { const n = !on; if (checked === undefined) setInner(n); onCheckedChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="checkbox" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block break-words text-sm font-semibold text-foreground">Haul away {item}</span><span className="block text-xs text-muted-foreground">{fee === 0 ? "No fee" : `Fee ${money(fee, currency)}`}{note ? `, ${note}` : ""}</span></span>
        <span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Haul away requested" : "Not requested"}</span>
      </button>
    </div>
  );
});
HaulAwayRow.displayName = "HaulAwayRow";

export { HaulAwayRow };
