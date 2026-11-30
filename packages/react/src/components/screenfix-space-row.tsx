"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixSpaceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Size of the backup in gigabytes. */
  backupGb: number;
  /** Free space on the target in gigabytes. */
  freeGb: number;
}

const num = (n: number) => Number(n.toFixed(1));
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A backup space row. A bar for the backup size against the free space, with a mark at the free space, and the result in words (Backup 48 GB, 64 GB free, 16 GB spare, or 10 GB short). The frame turns to the warning token when short. Sizes are props from the kiosk, nothing is advised. */
const ScreenfixSpaceRow = React.forwardRef<HTMLDivElement, ScreenfixSpaceRowProps>(({ backupGb, freeGb, className, ...props }, ref) => {
  const d = freeGb - backupGb;
  const top = Math.max(backupGb, freeGb, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Backup size" aria-valuemin={0} aria-valuemax={top} aria-valuenow={backupGb} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(backupGb / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(freeGb / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Backup ${num(backupGb)} GB, ${num(freeGb)} GB free, ${num(Math.abs(d))} GB ${d < 0 ? "short" : "spare"}`}</p>
    </div>
  );
});
ScreenfixSpaceRow.displayName = "ScreenfixSpaceRow";

export { ScreenfixSpaceRow };
