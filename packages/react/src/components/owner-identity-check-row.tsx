"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface OwnerIdentityCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  owner?: string;
  matched?: string;
  verified?: boolean;
}

/** Owner identity check row: the owner and the details matched at the desk, and whether they are verified. */
export const OwnerIdentityCheckRow = React.forwardRef<HTMLDivElement, OwnerIdentityCheckRowProps>(function OwnerIdentityCheckRow(
  { className, owner = "Kavya Reddy", matched = "Matched by phone number and postcode", verified = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{owner}</p>
        <p className="break-words text-xs text-muted-foreground">{matched}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", verified ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{verified ? "Verified" : "To verify"}</span>
    </div>
  );
});
