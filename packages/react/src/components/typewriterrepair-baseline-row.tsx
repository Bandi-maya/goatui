"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairBaselineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Letters with their offset from the baseline in millimetres, plus above and minus below. */
  letters: TypewriterrepairLetter[];
}

export interface TypewriterrepairLetter {
  id: string;
  /** Letter as typed. */
  label: string;
  /** Offset in millimetres, plus above the baseline and minus below. */
  offset: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A baseline row. Typed letters in a row along a baseline, each moved up or down by its offset, and a line in words (Baseline 5 letters, 2 off, largest 0.6 mm). Offsets are props from the bench, display only, nothing is advised. */
const TypewriterrepairBaselineRow = React.forwardRef<HTMLDivElement, TypewriterrepairBaselineRowProps>(({ letters, className, ...props }, ref) => {
  const off = letters.filter((l) => l.offset !== 0);
  const big = Math.max(0, ...letters.map((l) => Math.abs(l.offset)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-baseline gap-3 border-b-2 border-foreground pb-1 pt-4 font-mono text-lg font-bold text-foreground">{letters.map((l) => (<li key={l.id} style={{ transform: `translateY(${-l.offset * 8}px)` }}>{l.label}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{letters.length === 0 ? "Baseline none typed" : `Baseline ${plural(letters.length, "letter")}, ${off.length} off, largest ${big} mm`}</p>
    </div>
  );
});
TypewriterrepairBaselineRow.displayName = "TypewriterrepairBaselineRow";

export { TypewriterrepairBaselineRow };
