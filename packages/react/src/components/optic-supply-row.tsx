"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticSupplyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lens type as written, for example Daily lenses. */
  wearType: string;
  /** Lenses in a full box. */
  boxSize: number;
  /** Lenses left, from the parent. */
  lensesLeft: number;
  /** Lenses used each day. Defaults to 2, one per eye. */
  perDay?: number;
  /** Days left at or below which the state is a warning. Defaults to 7. */
  warnAtDays?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A contact lens supply row. The lens type, a bar of lenses left against a full box, the days that covers (lenses left divided by lenses used a day) and a state in words (About 15 days left, Running low, 4 days left, None left) with a frame from the plain, warning and destructive tokens. Counts are props. */
const OpticSupplyRow = React.forwardRef<HTMLDivElement, OpticSupplyRowProps>(({ wearType, boxSize, lensesLeft, perDay = 2, warnAtDays = 7, className, ...props }, ref) => {
  const days = Math.floor(Math.max(0, lensesLeft) / Math.max(1, perDay));
  const tone = lensesLeft <= 0 ? "destructive" : days <= warnAtDays ? "warning" : "plain";
  const word = lensesLeft <= 0 ? "None left" : days <= warnAtDays ? `Running low, ${plural(days, "day")} left` : `About ${plural(days, "day")} left`;
  const pct = Math.min(100, Math.max(0, (lensesLeft / Math.max(1, boxSize)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{wearType}</p><p className="text-xs text-muted-foreground">{lensesLeft} of {boxSize} lenses</p></div>
      <div aria-hidden className="mt-2 h-2 w-full overflow-hidden rounded-sm border border-border"><div className="h-full bg-foreground transition-all duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
OpticSupplyRow.displayName = "OpticSupplyRow";

export { OpticSupplyRow };
