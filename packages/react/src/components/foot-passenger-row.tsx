"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FootPassengerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Adult fare. */
  adultFare: number;
  /** Child fare. */
  childFare: number;
  /** Child age range text, for example ages 5 to 15. */
  childAges?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Most passengers of each kind. Defaults to 9. */
  max?: number;
  /** Controlled adults. */
  adultCount?: number;
  /** Initial adults when uncontrolled. */
  defaultAdultCount?: number;
  /** Controlled children. */
  childCount?: number;
  /** Initial children when uncontrolled. */
  defaultChildCount?: number;
  /** Called with the adult count. */
  onAdultCountChange?: (n: number) => void;
  /** Called with the child count. */
  onChildCountChange?: (n: number) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const SB = "flex h-10 w-10 items-center justify-center rounded-md border-2 border-primary text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

function Stepper({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label={`Remove one ${label}`} disabled={value <= 0} onClick={() => onChange(value - 1)} className={SB}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
      <span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{value}</span>
      <button type="button" aria-label={`Add one ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className={SB}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
    </div>
  );
}

const useCount = (value: number | undefined, def: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, (n: number) => { if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A foot passenger row. Adult and child steppers with Remove one and Add one buttons, the fare for each, and the party in words (2 adults, 1 child, $52.00). Controlled or uncontrolled, bounded by max. */
const FootPassengerRow = React.forwardRef<HTMLDivElement, FootPassengerRowProps>(({ adultFare, childFare, childAges, currency = "$", max = 9, adultCount, defaultAdultCount = 1, childCount, defaultChildCount = 0, onAdultCountChange, onChildCountChange, className, ...props }, ref) => {
  const [a, setA] = useCount(adultCount, defaultAdultCount, onAdultCountChange);
  const [c, setC] = useCount(childCount, defaultChildCount, onChildCountChange);
  const words = [`${a} ${a === 1 ? "adult" : "adults"}`, `${c} ${c === 1 ? "child" : "children"}`].join(", ");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-foreground">Adults</p><p className="text-xs text-muted-foreground">{money(adultFare, currency)} each</p></div><Stepper label="adult" value={a} max={max} onChange={setA} /></div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-foreground">Children</p><p className="text-xs text-muted-foreground">{money(childFare, currency)} each{childAges ? `, ${childAges}` : ""}</p></div><Stepper label="child" value={c} max={max} onChange={setC} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{words}, {money(a * adultFare + c * childFare, currency)}</p>
    </div>
  );
});
FootPassengerRow.displayName = "FootPassengerRow";

export { FootPassengerRow };
