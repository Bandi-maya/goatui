"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BumperRailsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lane label, for example Lane 7. */
  lane: string;
  /** Fee for bumpers. Zero reads as Free. */
  fee?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled on state. */
  checked?: boolean;
  /** Initial on state when uncontrolled. */
  defaultChecked?: boolean;
  /** Called when the option changes. */
  onCheckedChange?: (checked: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A bumper rails option row. Lane and fee, and a switch with the state in words (Bumpers up, Bumpers down). The words and a mark carry the state, not the colour. Controlled or uncontrolled. */
const BumperRailsRow = React.forwardRef<HTMLDivElement, BumperRailsRowProps>(({ lane, fee = 0, currency = "$", checked, defaultChecked = false, onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const flip = () => { const n = !on; if (checked === undefined) setInner(n); onCheckedChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">{lane}, bumper rails</span><span className="block text-xs text-muted-foreground">{fee === 0 ? "Free" : `+${money(fee, currency)}`}</span></span>
        <span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Bumpers up" : "Bumpers down"}</span>
      </button>
    </div>
  );
});
BumperRailsRow.displayName = "BumperRailsRow";

export { BumperRailsRow };
