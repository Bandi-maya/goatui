"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikeSpaceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bike spaces left on the train. Supplied by the parent. */
  left: number;
  /** Reservation fee. Zero reads as Free. */
  fee: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Operator note, for example Reservation is required. */
  note?: string;
  /** Controlled reserved state. */
  reserved?: boolean;
  /** Initial reserved state when uncontrolled. */
  defaultReserved?: boolean;
  /** Called when the reservation changes. */
  onReservedChange?: (reserved: boolean) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A bike space reservation row. The spaces left in words (4 spaces left, Only 1 space left, No spaces left), the fee, and a Reserve space toggle with aria-pressed that is disabled when none are left. Reserved in words with a mark. Controlled or uncontrolled. */
const BikeSpaceRow = React.forwardRef<HTMLDivElement, BikeSpaceRowProps>(({ left, fee, currency = "$", note, reserved, defaultReserved = false, onReservedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultReserved);
  const none = left <= 0;
  const on = !none && (reserved ?? inner);
  const flip = () => { const n = !on; if (reserved === undefined) setInner(n); onReservedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : !none && left === 1 ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="text-sm font-semibold text-foreground">Bike space, {fee === 0 ? "free" : money(fee, currency)}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Space reserved" : none ? "No spaces left" : left === 1 ? "Only 1 space left" : `${left} spaces left`}</p>{note && <p className="break-words text-xs text-muted-foreground">{note}</p>}</div>
      <button type="button" aria-pressed={on} disabled={none} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Reserved, undo" : "Reserve space"}</button>
    </div>
  );
});
BikeSpaceRow.displayName = "BikeSpaceRow";

export { BikeSpaceRow };
