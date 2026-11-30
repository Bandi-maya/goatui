"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RushUpgradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Standard ready date text. */
  standardReady: string;
  /** Rush ready date text. */
  rushReady: string;
  /** Extra fee for rush. */
  fee: number;
  /** Currency symbol. */
  currency?: string;
  /** Controlled rush state. */
  rush?: boolean;
  /** Initial rush state when uncontrolled. */
  defaultRush?: boolean;
  /** Called when the rush state changes. */
  onRushChange?: (rush: boolean) => void;
}

/** A rush job upgrade row. A switch between standard and rush with both ready dates and the extra fee in words (Standard, ready Fri or Rush, ready Wed, +10.00). Controlled or uncontrolled. */
const RushUpgradeRow = React.forwardRef<HTMLDivElement, RushUpgradeRowProps>(({ standardReady, rushReady, fee, currency = "", rush, defaultRush = false, onRushChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultRush);
  const on = rush ?? inner;
  const flip = () => { const n = !on; if (rush === undefined) setInner(n); onRushChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="text-sm font-semibold text-foreground">Rush service</p><p role="status" className="text-xs text-foreground">{on ? `Rush, ready ${rushReady}, +${currency}${fee.toFixed(2)}` : `Standard, ready ${standardReady}`}</p></div>
      <button type="button" role="switch" aria-checked={on} aria-label="Rush service" onClick={flip} className="inline-flex h-10 w-16 shrink-0 items-center rounded-md border-2 border-primary px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><span className={cn("flex h-6 w-7 items-center justify-center rounded-md text-xs font-semibold transition-transform duration-150 ease-out", on ? "translate-x-6 bg-foreground text-card" : "translate-x-0 bg-muted text-foreground")}>{on ? "On" : "Off"}</span></button>
    </div>
  );
});
RushUpgradeRow.displayName = "RushUpgradeRow";

export { RushUpgradeRow };
