"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioPackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pack as written, for example 10 class pack. */
  pack: string;
  /** Classes in the pack. */
  total: number;
  /** Classes left, from the parent. */
  left: number;
  /** Expiry date as written. */
  expiresOn: string;
  /** Whole days until the pack expires, from the parent. Negative means expired. */
  daysLeft: number;
  /** Days left at or below which the state is a warning. Defaults to 14. */
  warnWithinDays?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A class pack balance row. The pack, one segment per class (solid when used, outlined when left), the classes left in words and the expiry in words (Expires in 24 days, Expires today, Expired 3 days ago) with a frame from the plain, warning and destructive tokens. Counts and days come from the parent. */
const StudioPackRow = React.forwardRef<HTMLDivElement, StudioPackRowProps>(({ pack, total, left, expiresOn, daysLeft, warnWithinDays = 14, className, ...props }, ref) => {
  const tone = daysLeft < 0 || left <= 0 ? "destructive" : daysLeft <= warnWithinDays ? "warning" : "plain";
  const when = daysLeft < 0 ? `Expired ${plural(-daysLeft, "day")} ago` : daysLeft === 0 ? "Expires today" : `Expires in ${plural(daysLeft, "day")}`;
  const used = Math.max(0, total - Math.max(0, left));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{pack}</p><p className="text-xs text-muted-foreground">Ends {expiresOn}</p></div>
      <div aria-hidden className="mt-2 flex gap-1">{Array.from({ length: total }, (_, i) => <span key={i} className={cn("h-2 flex-1 rounded-sm border border-foreground", i < used ? "bg-foreground" : "bg-card")} />)}</div>
      <p className="mt-2 text-sm font-semibold text-foreground">{left <= 0 ? "No classes left" : `${left} of ${total} classes left`}</p>
      <p role="status" className="text-xs font-semibold text-foreground">{when}</p>
    </div>
  );
});
StudioPackRow.displayName = "StudioPackRow";

export { StudioPackRow };
