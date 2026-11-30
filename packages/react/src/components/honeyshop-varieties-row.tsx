"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopVarietiesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Honey varieties with the jars in stock. */
  varieties: HoneyshopVariety[];
}

export interface HoneyshopVariety {
  id: string;
  /** Floral source as written, such as Heather. */
  label: string;
  /** Jars in stock. */
  jars: number;
}

/** A honey varieties row. A tile for each floral source with the jar count and the best stocked solid, and a line in words (Varieties 3, 21 jars, most Heather). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopVarietiesRow = React.forwardRef<HTMLDivElement, HoneyshopVarietiesRowProps>(({ varieties, className, ...props }, ref) => {
  const total = varieties.reduce((a, v) => a + v.jars, 0);
  const top = Math.max(0, ...varieties.map((v) => v.jars));
  const most = varieties.find((v) => v.jars === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-2 text-xs font-bold tabular-nums">{varieties.map((v) => (<li key={v.id} className={cn("flex flex-col rounded-md border-2 border-foreground px-2 py-1.5", v === most ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="truncate">{v.label}</span><span className="text-base">{v.jars}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{varieties.length === 0 || !most || total === 0 ? "Varieties none in stock" : `Varieties ${varieties.length}, ${total} ${total === 1 ? "jar" : "jars"}, most ${most.label}`}</p>
    </div>
  );
});
HoneyshopVarietiesRow.displayName = "HoneyshopVarietiesRow";

export { HoneyshopVarietiesRow };
