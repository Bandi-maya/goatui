"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskStretchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shoe width before stretching in millimetres. */
  before: number;
  /** Shoe width after stretching in millimetres. */
  after: number;
}


/** A shoe stretch row. Two bars, the width before as a dashed outline and the width after solid, with the millimetres at the right, and a line in words (Stretch 92 to 96 mm, 4 mm wider). Widths are props from the desk, nothing is advised. */
const KeykioskStretchRow = React.forwardRef<HTMLDivElement, KeykioskStretchRowProps>(({ before, after, className, ...props }, ref) => {
  const top = Math.max(before, after, 1);
  const diff = after - before;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">
        <li className="flex items-center gap-2"><span className="w-12 shrink-0">before</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-dashed border-foreground" style={{ width: `${(before / top) * 100}%` }} /></span><span className="shrink-0">{`${before} mm`}</span></li>
        <li className="flex items-center gap-2"><span className="w-12 shrink-0">after</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(after / top) * 100}%` }} /></span><span className="shrink-0">{`${after} mm`}</span></li>
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{diff === 0 ? `Stretch ${before} mm, no change` : `Stretch ${before} to ${after} mm, ${Math.abs(diff)} mm ${diff > 0 ? "wider" : "narrower"}`}</p>
    </div>
  );
});
KeykioskStretchRow.displayName = "KeykioskStretchRow";

export { KeykioskStretchRow };
