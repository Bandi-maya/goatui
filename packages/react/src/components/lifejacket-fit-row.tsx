"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LifejacketFitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Guest name. */
  guest: string;
  /** Chest measurement in cm, from the fitting. */
  chestCm?: number;
  /** Size label chosen by staff, for example M. */
  size: string;
  /** Controlled fitted state. */
  fitted?: boolean;
  /** Initial fitted state when uncontrolled. */
  defaultFitted?: boolean;
  /** Called when the fitted state changes. */
  onFittedChange?: (fitted: boolean) => void;
}

/** A lifejacket size fit row. Guest, the size and chest measurement from the parent, a state in words (Fitted, size M or Not fitted yet) and a Mark as fitted toggle with a mark. Controlled or uncontrolled. */
const LifejacketFitRow = React.forwardRef<HTMLDivElement, LifejacketFitRowProps>(({ guest, chestCm, size, fitted, defaultFitted = false, onFittedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultFitted);
  const on = fitted ?? inner;
  const flip = () => { const n = !on; if (fitted === undefined) setInner(n); onFittedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-success" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{guest}</p><p className="text-xs text-muted-foreground">Size {size}{chestCm !== undefined ? `, chest ${chestCm} cm` : ""}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Fitted, size ${size}` : "Not fitted yet"}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Fitted, undo" : "Mark as fitted"}</button>
    </div>
  );
});
LifejacketFitRow.displayName = "LifejacketFitRow";

export { LifejacketFitRow };
