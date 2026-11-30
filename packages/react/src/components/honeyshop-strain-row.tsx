"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopStrainRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Batches strained. */
  strained: number;
  /** Batches settled. */
  settled: number;
  /** Batches jarred. */
  jarred: number;
}


/** A strainer stages row. Three centred bars that narrow with the counts, strained as an outline, settled with a heavy outline and jarred solid, each with its word and count, and a line in words (Strain 8 strained, 5 settled, 3 jarred). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopStrainRow = React.forwardRef<HTMLDivElement, HoneyshopStrainRowProps>(({ strained, settled, jarred, className, ...props }, ref) => {
  const max = Math.max(1, strained, settled, jarred);
  const w = (n: number) => `${Math.max(22, (n / max) * 100)}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums">
        <span className="flex h-6 items-center justify-center rounded-md border-2 border-foreground bg-card text-foreground" style={{ width: w(strained) }}>{`strained ${strained}`}</span>
        <span className="flex h-6 items-center justify-center rounded-md border-4 border-foreground bg-card text-foreground" style={{ width: w(settled) }}>{`settled ${settled}`}</span>
        <span className="flex h-6 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-background" style={{ width: w(jarred) }}>{`jarred ${jarred}`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Strain ${strained} strained, ${settled} settled, ${jarred} jarred`}</p>
    </div>
  );
});
HoneyshopStrainRow.displayName = "HoneyshopStrainRow";

export { HoneyshopStrainRow };
