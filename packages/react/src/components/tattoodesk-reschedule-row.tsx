"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TattoodeskRescheduleRowProps extends Base {
  /** New slot text, as given. */
  slot: string;
  /** Whether moved. */
  moved: boolean;
}

/** New slot row. Says Moved or Kept. */
export const TattoodeskRescheduleRow = React.forwardRef<HTMLDivElement, TattoodeskRescheduleRowProps>(({ slot, moved, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "New slot"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{slot}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", moved ? "bg-success/15" : "bg-muted")}>{moved ? "Moved" : "Kept"}</span>
    </div>
  );
});
TattoodeskRescheduleRow.displayName = "TattoodeskRescheduleRow";
