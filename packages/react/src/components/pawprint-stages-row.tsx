"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintStagesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pets in the bath. */
  bath: number;
  /** Pets drying. */
  drying: number;
  /** Pets being finished. */
  finishing: number;
}


/** A grooming stages row. A short list down a line with a dot for each stage, bath then drying then finishing, and the count beside it, and a line in words (Stages 2 in bath, 3 drying, 1 finishing). Counts are props from the floor, display only, nothing is advised. */
const PawprintStagesRow = React.forwardRef<HTMLDivElement, PawprintStagesRowProps>(({ bath, drying, finishing, className, ...props }, ref) => {
  const rows: [string, number][] = [["In bath", bath], ["Drying", drying], ["Finishing", finishing]];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="relative flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground"><span className="absolute bottom-2 left-[7px] top-2 block w-0.5 bg-foreground" />{rows.map(([w, n]) => (<li key={w} className="relative flex items-center gap-3"><span className={cn("block h-4 w-4 shrink-0 rounded-full border-2 border-foreground", n > 0 ? "bg-foreground" : "bg-card")} /><span className="flex-1">{w}</span><span>{n}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Stages ${bath} in bath, ${drying} drying, ${finishing} finishing`}</p>
    </div>
  );
});
PawprintStagesRow.displayName = "PawprintStagesRow";

export { PawprintStagesRow };
