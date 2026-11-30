"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReturnFlexRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Return sailing label. */
  returnSailing: string;
  /** Fee for a flexible return. Zero reads as Free. */
  fee: number;
  /** Change terms from the operator, for example Change up to 2 hours before departure. */
  terms?: string;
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

/** A return sailing flex row. The return sailing, the fee, the operator's change terms and a switch with the state in words (Flexible return added, Fixed return). Controlled or uncontrolled. Terms and fee are props. */
const ReturnFlexRow = React.forwardRef<HTMLDivElement, ReturnFlexRowProps>(({ returnSailing, fee, terms, currency = "$", checked, defaultChecked = false, onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const flip = () => { const n = !on; if (checked === undefined) setInner(n); onCheckedChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block break-words text-sm font-semibold text-foreground">{returnSailing}</span><span className="block text-xs text-muted-foreground">Flexible return {fee === 0 ? "free" : `+${money(fee, currency)}`}{terms ? `, ${terms}` : ""}</span></span>
        <span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Flexible return added" : "Fixed return"}</span>
      </button>
    </div>
  );
});
ReturnFlexRow.displayName = "ReturnFlexRow";

export { ReturnFlexRow };
