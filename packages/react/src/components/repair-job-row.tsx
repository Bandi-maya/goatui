"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RepairKind = "patch" | "zip" | "button" | "seam";
export type RepairState = "waiting" | "working" | "done";

export interface RepairJobRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kind of repair. */
  kind: RepairKind;
  /** Where on the garment, for example Left knee. */
  location: string;
  /** Count, for example 3 buttons. */
  count?: number;
  /** Price. */
  price: number;
  /** Currency symbol. */
  currency?: string;
  /** Job state. */
  state: RepairState;
}

const KIND: Record<RepairKind, string> = { patch: "Patch", zip: "Zip replacement", button: "Button", seam: "Seam repair" };
const STATE: Record<RepairState, { word: string; frame: string }> = {
  waiting: { word: "Waiting", frame: "border-border" },
  working: { word: "In progress", frame: "border-primary" },
  done: { word: "Done", frame: "border-success" },
};

/** A repair patch and zip replacement row. Kind (Patch, Zip replacement, Button, Seam repair), location, count and price, and the state in words (Waiting, In progress, Done) with a frame from the plain, primary and success tokens. */
const RepairJobRow = React.forwardRef<HTMLDivElement, RepairJobRowProps>(({ kind, location, count, price, currency = "", state, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-md border-2 bg-card p-3", STATE[state].frame, className)} {...props}>
    <div className="min-w-[8rem]"><p className="text-sm font-semibold text-foreground">{KIND[kind]}{count && count > 1 ? `, ${count}` : ""}</p><p className="text-xs text-muted-foreground">{location}, {currency}{price.toFixed(2)}</p></div>
    <p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "done" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{STATE[state].word}</p>
  </div>
));
RepairJobRow.displayName = "RepairJobRow";

export { RepairJobRow };
