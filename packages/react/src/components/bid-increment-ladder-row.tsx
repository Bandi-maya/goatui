"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BidIncrementLadderRowProps extends Base {
  /** Range text, for example "$500 to $1,000". */
  range: string;
  /** Increment text, for example "$50". */
  increment: string;
  /** True for the range the current bid sits in. */
  current?: boolean;
}

/** Bid increment ladder row. Says Current step on the active range. */
export const BidIncrementLadderRow = React.forwardRef<HTMLDivElement, BidIncrementLadderRowProps>(({ range, increment, current, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", current && "border-primary", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? range}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">Steps of {increment}</p>
      </div>
      {current && <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-primary/10">Current step</span>}
    </div>
  );
});
BidIncrementLadderRow.displayName = "BidIncrementLadderRow";
