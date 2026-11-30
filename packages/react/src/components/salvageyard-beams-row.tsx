"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardBeamsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Timber beams with lengths. */
  beams: SalvageyardBeam[];
}

export interface SalvageyardBeam {
  id: string;
  /** Beam as written. */
  label: string;
  /** Length in metres. */
  metres: number;
}

/** A timber beams row. One bar for each beam, sized by its length with the length in metres at the right, and a line in words (Beams 3 listed, longest Oak 4.8 m). Lengths are props from the desk, nothing is advised. */
const SalvageyardBeamsRow = React.forwardRef<HTMLDivElement, SalvageyardBeamsRowProps>(({ beams, className, ...props }, ref) => {
  const max = Math.max(0.1, ...beams.map((b) => b.metres));
  const top = beams.reduce((a, b) => (b.metres > a.metres ? b : a), beams[0]);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{beams.map((b) => (<li key={b.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-14 shrink-0">{b.label}</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(b.metres / max) * 100}%` }} /></span><span className="w-12 text-right tabular-nums">{`${b.metres.toFixed(1)} m`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!top ? "Beams none listed" : `Beams ${beams.length} listed, longest ${top.label} ${top.metres.toFixed(1)} m`}</p>
    </div>
  );
});
SalvageyardBeamsRow.displayName = "SalvageyardBeamsRow";

export { SalvageyardBeamsRow };
