"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchMixRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts of the potting mix. */
  parts: PottingbenchPart[];
}

export interface PottingbenchPart {
  id: string;
  /** Part as written. */
  label: string;
  /** Parts of the mix. */
  parts: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A potting mix row. One block per part sized by its share, split by borders so no colour is needed, and a line in words (Bark 2, Grit 1, Peat 1, 4 parts). Parts are props from the bench, nothing is advised. */
const PottingbenchMixRow = React.forwardRef<HTMLDivElement, PottingbenchMixRowProps>(({ parts, className, ...props }, ref) => {
  const total = parts.reduce((a, p) => a + p.parts, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-6 w-full overflow-hidden rounded-md border-2 border-foreground">{parts.map((p, i) => (<span key={p.id} className={cn("h-full border-foreground", i > 0 && "border-l-2", i % 2 ? "bg-card" : "bg-muted")} style={{ flexGrow: p.parts, flexBasis: 0 }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${parts.map((p) => `${p.label} ${p.parts}`).join(", ")}, ${plural(total, "part")}`}</p>
    </div>
  );
});
PottingbenchMixRow.displayName = "PottingbenchMixRow";

export { PottingbenchMixRow };
