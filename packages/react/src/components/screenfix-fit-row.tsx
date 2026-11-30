"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixFitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Handset model as written at the counter. */
  model: string;
  /** Models the part is listed to fit. */
  fits: string[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A part fit row. The models the part is listed to fit as chips with a ring on the handset, and the result in words (Part fits 3 models, Model A2 is listed, or is not listed). The frame turns to the warning token when the model is not listed. Lists are props from the supplier, nothing is advised. */
const ScreenfixFitRow = React.forwardRef<HTMLDivElement, ScreenfixFitRowProps>(({ model, fits, className, ...props }, ref) => {
  const ok = fits.includes(model);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <ul className="flex flex-wrap gap-1">{fits.map((f) => <li key={f} className={cn("rounded-md border-2 border-foreground px-2 py-0.5 text-xs font-semibold text-foreground", f === model && "ring-2 ring-foreground ring-offset-2 ring-offset-card")}>{f}</li>)}</ul>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`Part fits ${plural(fits.length, "model")}, ${model} ${ok ? "is listed" : "is not listed"}`}</p>
    </div>
  );
});
ScreenfixFitRow.displayName = "ScreenfixFitRow";

export { ScreenfixFitRow };
