"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
export interface ExpiringPointsRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  points: number;
  /** When they expire, for example "Dec 31". */
  expiresOn: string;
  /** Days left. Under 8 turns the row urgent. */
  daysLeft: number;
  onUse?: () => void;
  locale?: string;
}

/** Warning row for points about to expire, with an optional Use points action. */
export const ExpiringPointsRow = React.forwardRef<HTMLDivElement, ExpiringPointsRowProps>(({ points, expiresOn, daysLeft, onUse, locale = "en-US", className, label, ...props }, ref) => {
  const urgent = daysLeft < 8;
  return (
    <div ref={ref} role="status" aria-label={label} className={cn("box-border flex w-full max-w-md items-center justify-between gap-3 rounded-xl border p-3", urgent ? "border-warning/50 bg-warning/10" : "border-border bg-card", className)} {...props}>
      <div className="grid min-w-0"><span className="text-sm font-semibold text-foreground"><span className="tabular-nums">{num(points, locale)}</span> points expire {expiresOn}</span><span className={cn("text-xs", urgent ? "font-medium text-warning" : "text-muted-foreground")}>{daysLeft <= 0 ? "Expires today" : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}</span></div>
      {onUse && <button type="button" onClick={onUse} className="h-8 shrink-0 appearance-none rounded-md border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Use points</button>}
    </div>
  );
});
ExpiringPointsRow.displayName = "ExpiringPointsRow";
