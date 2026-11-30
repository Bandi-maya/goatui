"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CheckInKeySafeRowProps extends Base {
  /** Check in time text. */
  checkIn: string;
  keySafe: "sent" | "pending";
}

/** Check in and key safe row. Says Code sent or Code pending. The code itself is never shown. */
export const CheckInKeySafeRow = React.forwardRef<HTMLDivElement, CheckInKeySafeRowProps>(({ checkIn, keySafe, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Check in"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{checkIn}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", keySafe === "sent" ? "bg-success/15" : "bg-warning/20")}>{keySafe === "sent" ? "Code sent" : "Code pending"}</span>
    </div>
  );
});
CheckInKeySafeRow.displayName = "CheckInKeySafeRow";
