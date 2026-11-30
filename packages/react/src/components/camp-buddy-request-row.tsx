"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CampBuddyRequestRowProps extends Base {
  child: string;
  /** Buddy name. Leave out for no request. */
  buddy?: string;
}

/** Buddy request row. Says Buddy requested or No request. */
export const CampBuddyRequestRow = React.forwardRef<HTMLDivElement, CampBuddyRequestRowProps>(({ child, buddy, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? child}</p>
        {buddy && <p className="m-0 break-words text-xs text-muted-foreground">With {buddy}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", buddy ? "bg-success/15" : "bg-muted")}>{buddy ? "Buddy requested" : "No request"}</span>
    </div>
  );
});
CampBuddyRequestRow.displayName = "CampBuddyRequestRow";
