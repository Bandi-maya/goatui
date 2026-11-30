"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CourierReturnFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Courier name. */
  courier: string;
  /** Return fee. Zero reads as No fee. */
  fee: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Delivery estimate text, for example 2 to 3 working days. */
  eta?: string;
  /** Controlled chosen state. */
  checked?: boolean;
  /** Initial chosen state when uncontrolled. */
  defaultChecked?: boolean;
  /** Called when courier return is chosen or removed. */
  onCheckedChange?: (checked: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A courier return fee row. A switch to have the item sent back, the courier, the fee in words and the estimate. The result is written out (Courier return chosen, you pay $8.50, Collect in person, you pay nothing). Controlled or uncontrolled, fees are props. */
const CourierReturnFeeRow = React.forwardRef<HTMLDivElement, CourierReturnFeeRowProps>(({ courier, fee, currency = "$", eta, checked, defaultChecked = false, onCheckedChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(checked, defaultChecked, onCheckedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">Send it back by {courier}</span><span className="block text-xs text-muted-foreground">{fee === 0 ? "No fee" : `Fee ${money(fee, currency)}`}{eta ? `, ${eta}` : ""}</span><span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? (fee === 0 ? "Courier return chosen, you pay nothing" : `Courier return chosen, you pay ${money(fee, currency)}`) : "Collect in person, you pay nothing"}</span></span>
      </button>
    </div>
  );
});
CourierReturnFeeRow.displayName = "CourierReturnFeeRow";

export { CourierReturnFeeRow };
