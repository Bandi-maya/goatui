"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleLoansRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kinds of tool with how many are out and in all. */
  kinds: KnitcircleKind[];
}

export interface KnitcircleKind {
  id: string;
  /** Kind as written, such as Needles. */
  label: string;
  /** Number out on loan. */
  out: number;
  /** Number owned. */
  total: number;
}

/** A tool loans row. A bar for each kind of tool filled to the number out of the total, with the counts, and a line in words (Loans 9 of 24 out). Counts are props from the desk, display only, nothing is advised. */
const KnitcircleLoansRow = React.forwardRef<HTMLDivElement, KnitcircleLoansRowProps>(({ kinds, className, ...props }, ref) => {
  const out = kinds.reduce((a, k) => a + k.out, 0);
  const total = kinds.reduce((a, k) => a + k.total, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{kinds.map((k) => (<li key={k.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-16 shrink-0">{k.label}</span><span className="h-3 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${Math.min(100, (k.out / Math.max(1, k.total)) * 100)}%` }} /></span><span className="shrink-0">{`${k.out}/${k.total}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 ? "Loans none listed" : `Loans ${out} of ${total} out`}</p>
    </div>
  );
});
KnitcircleLoansRow.displayName = "KnitcircleLoansRow";

export { KnitcircleLoansRow };
