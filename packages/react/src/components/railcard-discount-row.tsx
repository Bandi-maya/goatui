"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RailcardDiscountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Railcard name. */
  card: string;
  /** Discount percent, from the card terms. */
  percent: number;
  /** Fare before the discount. */
  fare: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Terms text, for example Not valid before 09:30 on weekdays. */
  terms?: string;
  /** Controlled applied state. */
  checked?: boolean;
  /** Initial applied state when uncontrolled. */
  defaultChecked?: boolean;
  /** Called when the card is applied or removed. */
  onCheckedChange?: (checked: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A railcard discount row. Card, percent and terms, a switch, and the result in words (Railcard applied, $18.00 off, fare $42.00, No railcard, fare $60.00). Controlled or uncontrolled. The terms and percent are props, nothing is checked. */
const RailcardDiscountRow = React.forwardRef<HTMLDivElement, RailcardDiscountRowProps>(({ card, percent, fare, currency = "$", terms, checked, defaultChecked = false, onCheckedChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(checked, defaultChecked, onCheckedChange);
  const off = fare * percent / 100;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">{card}, {percent}% off</span>{terms && <span className="block break-words text-xs text-muted-foreground">{terms}</span>}<span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Railcard applied, ${money(off, currency)} off, fare ${money(fare - off, currency)}` : `No railcard, fare ${money(fare, currency)}`}</span></span>
      </button>
    </div>
  );
});
RailcardDiscountRow.displayName = "RailcardDiscountRow";

export { RailcardDiscountRow };
