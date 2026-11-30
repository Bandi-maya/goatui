"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkProofsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Proof test samples with the figure logged for each. */
  samples: RopewalkProof[];
  /** Unit written after each figure. Defaults to kN. */
  unit?: string;
}

export interface RopewalkProof {
  id: string;
  /** Sample as written. */
  label: string;
  /** Figure logged for the sample. */
  value: number;
}

/** A proof test log row. A line for each sample with a bar sized to its logged figure and the figure written beside it, and a line in words (Proofs 3 logged, highest Sample B). Figures are props from the yard, display only, no pass or fail is shown and nothing is advised. */
const RopewalkProofsRow = React.forwardRef<HTMLDivElement, RopewalkProofsRowProps>(({ samples, unit = "kN", className, ...props }, ref) => {
  const top = Math.max(0, ...samples.map((s) => s.value));
  const high = samples.find((s) => s.value === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{samples.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-16 shrink-0 truncate">{s.label}</span><span className="h-3 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${top === 0 ? 0 : (s.value / top) * 100}%` }} /></span><span className="shrink-0">{`${s.value} ${unit}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{samples.length === 0 || !high ? "Proofs none logged" : `Proofs ${samples.length} logged, highest ${high.label}`}</p>
    </div>
  );
});
RopewalkProofsRow.displayName = "RopewalkProofsRow";

export { RopewalkProofsRow };
