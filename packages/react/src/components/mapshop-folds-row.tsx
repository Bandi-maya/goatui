"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopFoldsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Maps folded. */
  folded: number;
  /** Maps flat. */
  flat: number;
}


/** A folded or flat row. Two tiles, a folded square with crease lines and a flat wide sheet, each with its count and word, and a line in words (Folds 14 folded, 6 flat). Counts are props from the counter, display only, nothing is advised. */
const MapshopFoldsRow = React.forwardRef<HTMLDivElement, MapshopFoldsRowProps>(({ folded, flat, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-2 text-xs font-bold tabular-nums text-foreground">
        <li className="flex flex-col items-center gap-1 rounded-md border-2 border-foreground bg-card py-2"><svg aria-hidden viewBox="0 0 32 24" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><rect x="8" y="3" width="16" height="18" rx="2" /><path d="M8 9h16M8 15h16" /></svg><span className="text-base">{folded}</span><span className="font-semibold">folded</span></li>
        <li className="flex flex-col items-center gap-1 rounded-md border-2 border-foreground bg-card py-2"><svg aria-hidden viewBox="0 0 32 24" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><rect x="2" y="5" width="28" height="14" rx="2" /></svg><span className="text-base">{flat}</span><span className="font-semibold">flat</span></li>
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Folds ${folded} folded, ${flat} flat`}</p>
    </div>
  );
});
MapshopFoldsRow.displayName = "MapshopFoldsRow";

export { MapshopFoldsRow };
