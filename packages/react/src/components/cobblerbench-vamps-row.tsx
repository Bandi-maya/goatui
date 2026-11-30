"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchVampsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Vamps patched. */
  patched: number;
  /** Vamps to patch. */
  vamps: number;
}


/** A vamps row. A vamp patch for each vamp to patch, solid for one patched and dashed for one waiting, and a line in words (Vamps 3 of 6 vamps patched). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchVampsRow = React.forwardRef<HTMLDivElement, CobblerbenchVampsRowProps>(({patched, vamps, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(vamps, 24) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill={i < patched ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M6 19 L9 5 H15 L18 19 Z" strokeDasharray={i < patched ? undefined : "3 3"} /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Vamps ${patched} of ${vamps} vamps patched`}</p>
    </div>
  );
});
CobblerbenchVampsRow.displayName = "CobblerbenchVampsRow";

export { CobblerbenchVampsRow };
