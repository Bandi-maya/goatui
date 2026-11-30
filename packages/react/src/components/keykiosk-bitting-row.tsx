"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskBittingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cut depth at each position of the key, from shoulder to tip. */
  depths: number[];
}


/** A key bitting row. A blade drawn as a column for each position, shorter as the cut is deeper, with the depth number under it, and a line in words (Bitting 5 cuts, depths 3 1 4 2 5). Depths are props from the desk, nothing is advised. */
const KeykioskBittingRow = React.forwardRef<HTMLDivElement, KeykioskBittingRowProps>(({ depths, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex items-start gap-1 border-t-4 border-foreground">{depths.map((d, i) => (<li key={i} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span className="block w-4 bg-foreground" style={{ height: `${Math.max(4, 36 - d * 4)}px` }} /><span>{d}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{depths.length === 0 ? "Bitting none cut" : `Bitting ${depths.length} cuts, depths ${depths.join(" ")}`}</p>
    </div>
  );
});
KeykioskBittingRow.displayName = "KeykioskBittingRow";

export { KeykioskBittingRow };
