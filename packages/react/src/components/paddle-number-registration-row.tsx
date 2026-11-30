"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PaddleNumberRegistrationRowProps extends Base {
  bidder: string;
  /** Paddle number once issued. */
  paddle?: string;
  status: "pending" | "approved" | "declined";
}

/** Paddle number registration row. Says Pending, Approved or Declined. */
export const PaddleNumberRegistrationRow = React.forwardRef<HTMLDivElement, PaddleNumberRegistrationRowProps>(({ bidder, paddle, status, className, label, ...props }, ref) => {
  const names = { pending: "Pending", approved: "Approved", declined: "Declined" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? bidder}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{paddle ? `Paddle ${paddle}` : "No paddle yet"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "approved" ? "bg-success/15" : status === "declined" ? "bg-destructive/15" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
PaddleNumberRegistrationRow.displayName = "PaddleNumberRegistrationRow";
