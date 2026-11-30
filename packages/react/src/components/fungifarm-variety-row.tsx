"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmVarietyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Species on the shelf. */
  varieties: FungifarmVariety[];
}

export interface FungifarmVariety {
  id: string;
  /** Species as written. */
  label: string;
  /** Punnets on the shelf. */
  punnets: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A shelf varieties row. A chip for each species with its punnet count, solid when stocked and dashed with the words sold out at zero, and a line in words (Variety 3 listed, 14 punnets, 1 sold out). Counts are props from the desk, nothing is advised. */
const FungifarmVarietyRow = React.forwardRef<HTMLDivElement, FungifarmVarietyRowProps>(({ varieties, className, ...props }, ref) => {
  const total = varieties.reduce((a, v) => a + v.punnets, 0);
  const out = varieties.filter((v) => v.punnets === 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{varieties.map((v) => (<li key={v.id} className={cn("inline-flex items-center gap-1.5 rounded-md border-2 px-2 py-1 text-xs font-bold text-foreground", v.punnets === 0 ? "border-dashed border-border" : "border-foreground")}><span>{v.label}</span><span className="rounded-md bg-foreground px-1.5 tabular-nums text-card">{v.punnets === 0 ? "sold out" : v.punnets}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Variety ${varieties.length} listed, ${plural(total, "punnet")}, ${out} sold out`}</p>
    </div>
  );
});
FungifarmVarietyRow.displayName = "FungifarmVarietyRow";

export { FungifarmVarietyRow };
