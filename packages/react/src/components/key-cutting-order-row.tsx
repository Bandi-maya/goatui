"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type KeyOrderState = "queued" | "cut" | "collected";

export interface KeyCuttingOrderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Key type, for example Cylinder key. */
  keyType: string;
  /** Copies ordered. */
  copies: number;
  /** Price per copy. */
  price: number;
  /** Currency symbol. */
  currency?: string;
  /** Order state. */
  state: KeyOrderState;
  /** Called when Mark as cut is pressed. Shows only while queued. */
  onMarkCut?: () => void;
}

const KS: Record<KeyOrderState, { word: string; frame: string }> = {
  queued: { word: "Queued", frame: "border-border" },
  cut: { word: "Cut, ready to collect", frame: "border-primary" },
  collected: { word: "Collected", frame: "border-success" },
};

/** A key cutting order row. Key type, copies and price with the line total, the state in words (Queued, Cut, ready to collect, Collected) with a frame from the plain, primary and success tokens, and a Mark as cut button while queued. */
const KeyCuttingOrderRow = React.forwardRef<HTMLDivElement, KeyCuttingOrderRowProps>(({ keyType, copies, price, currency = "", state, onMarkCut, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", KS[state].frame, className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{keyType}, {copies} {copies === 1 ? "copy" : "copies"}</p><p className="text-xs text-muted-foreground">{currency}{price.toFixed(2)} each, {currency}{(copies * price).toFixed(2)} in total</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "collected" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{KS[state].word}</p></div>
    {state === "queued" && onMarkCut && <button type="button" onClick={onMarkCut} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Mark as cut</button>}
  </div>
));
KeyCuttingOrderRow.displayName = "KeyCuttingOrderRow";

export { KeyCuttingOrderRow };
