"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PledgeReminderRowProps extends Base {
  donor: string;
  /** Pledged amount text. */
  amount: string;
  /** Days until the pledge is due. Negative once overdue. */
  daysLeft: number;
  onRemind?: () => void;
}

/** Pledge reminder row. Says Due in N days, Due today or Overdue N days. */
export const PledgeReminderRow = React.forwardRef<HTMLDivElement, PledgeReminderRowProps>(({ donor, amount, daysLeft, onRemind, className, label, ...props }, ref) => {
  const abs = Math.abs(daysLeft);
  const unit = abs === 1 ? "day" : "days";
  const when = daysLeft === 0 ? "Due today" : daysLeft > 0 ? `Due in ${daysLeft} ${unit}` : `Overdue ${abs} ${unit}`;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? donor}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{amount} · {when}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", daysLeft < 0 ? "bg-destructive/15" : daysLeft <= 3 ? "bg-warning/20" : "bg-muted")}>{daysLeft < 0 ? "Overdue" : daysLeft <= 3 ? "Due soon" : "Pledged"}</span>
      {onRemind && <button type="button" onClick={onRemind} aria-label={`Remind ${donor}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Remind</button>}
    </div>
  );
});
PledgeReminderRow.displayName = "PledgeReminderRow";
