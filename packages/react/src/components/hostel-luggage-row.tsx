"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HostelLuggageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Check out time, as text. */
  checkout: string;
  /** Storage hours text, for example Until 20:00. */
  storedUntil: string;
  /** Fee per bag. Zero reads Free. */
  fee: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled store my bags state. */
  store?: boolean;
  /** Initial store my bags state when uncontrolled. */
  defaultStore?: boolean;
  /** Called when the state changes. */
  onStoreChange?: (store: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A checkout and luggage storage row. The check out time and a switch to leave bags after check out, with the hours and fee per bag. Written out as Bags stored, until 20:00 or No bag storage. Controlled or uncontrolled. */
const HostelLuggageRow = React.forwardRef<HTMLDivElement, HostelLuggageRowProps>(({ checkout, storedUntil, fee, currency = "$", store, defaultStore = false, onStoreChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(store, defaultStore, onStoreChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">Check out by {checkout}</span><span className="block text-xs text-muted-foreground">Leave bags after check out, {storedUntil}, {fee === 0 ? "free" : `${money(fee, currency)} a bag`}</span><span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Bags stored, ${storedUntil.toLowerCase()}` : "No bag storage"}</span></span>
      </button>
    </div>
  );
});
HostelLuggageRow.displayName = "HostelLuggageRow";

export { HostelLuggageRow };
