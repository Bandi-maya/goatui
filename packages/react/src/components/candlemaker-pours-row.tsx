"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerPoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pours of the day in order. */
  pours: CandlemakerPour[];
}

export interface CandlemakerPour {
  id: string;
  /** Time of the pour as written. */
  label: string;
  /** Wax poured in kilograms. */
  kg: number;
}

/** A pour log row. A line with a dot for each pour, the weight over it and the time under it, and a line in words (Pours 3, last 14:20, 8.5 kg in all). Times and weights are props from the desk, nothing is advised. */
const CandlemakerPoursRow = React.forwardRef<HTMLDivElement, CandlemakerPoursRowProps>(({ pours, className, ...props }, ref) => {
  const total = pours.reduce((a, p) => a + p.kg, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="relative flex justify-between gap-2 pt-1 before:absolute before:inset-x-3 before:top-[2.1rem] before:border-t-2 before:border-foreground">{pours.map((p) => (<li key={p.id} className="relative flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span>{`${p.kg.toFixed(1)} kg`}</span><span className="h-3 w-3 rounded-full border-2 border-foreground bg-card" /><span>{p.label}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{pours.length === 0 ? "Pours none" : `Pours ${pours.length}, last ${pours[pours.length - 1].label}, ${total.toFixed(1)} kg in all`}</p>
    </div>
  );
});
CandlemakerPoursRow.displayName = "CandlemakerPoursRow";

export { CandlemakerPoursRow };
