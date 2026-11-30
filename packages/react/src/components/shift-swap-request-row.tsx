"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ShiftSwapRequestRowProps extends Base {
  /** Volunteer asking for the swap. */
  from: string;
  /** Shift text, for example "Sat 9 am, Registration". */
  shift: string;
  status: "pending" | "accepted" | "declined";
  onAccept?: () => void;
  onDecline?: () => void;
}

/** Shift swap request row. Says Pending, Accepted or Declined. */
export const ShiftSwapRequestRow = React.forwardRef<HTMLDivElement, ShiftSwapRequestRowProps>(({ from, shift, status, onAccept, onDecline, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 flex-wrap", className)} {...props}>
      <div className="w-0 min-w-[8rem] flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? `${from} asks to swap`}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{shift}</p>
      </div>
      {status === "pending" ? (
        <div className="flex shrink-0 gap-2">
          {onDecline && <button type="button" onClick={onDecline} aria-label={`Decline swap from ${from}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Decline</button>}
          {onAccept && <button type="button" onClick={onAccept} aria-label={`Accept swap from ${from}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Accept</button>}
        </div>
      ) : (
        <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "accepted" ? "bg-success/15" : "bg-muted")}>{status === "accepted" ? "Accepted" : "Declined"}</span>
      )}
    </div>
  );
});
ShiftSwapRequestRow.displayName = "ShiftSwapRequestRow";
