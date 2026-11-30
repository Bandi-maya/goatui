"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryWithiesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Withy entries, each with its bundles. */
  withies: BasketryWithy[];
}

export interface BasketryWithy {
  id: string;
  /** Withy variety as written, such as Black Maul. */
  label: string;
  /** Bundles in stock. */
  bundles: number;
}

/** A withies row. A tied bundle of rods for each variety with its bundles, the most solid, and a line in words (Withies 3 varieties, 12 bundles, most Black Maul). Counts are props from the bench, display only, nothing is advised. */
const BasketryWithiesRow = React.forwardRef<HTMLDivElement, BasketryWithiesRowProps>(({withies, className, ...props }, ref) => {
  const total = withies.reduce((a, x) => a + x.bundles, 0);
  const top = Math.max(0, ...withies.map((x) => x.bundles));
  const most = withies.find((x) => x.bundles === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{withies.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 3v12 M10 3v12 M13.5 3v12" fill="none" /><rect x="4.5" y="9" width="11" height="3" rx="1.5" /></svg><span>{x.bundles}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{withies.length === 0 || !most || total === 0 ? "Withies none in stock" : `Withies ${withies.length} ${withies.length === 1 ? "variety" : "varieties"}, ${total} ${total === 1 ? "bundle" : "bundles"}, most ${most.label}`}</p>
    </div>
  );
});
BasketryWithiesRow.displayName = "BasketryWithiesRow";

export { BasketryWithiesRow };
