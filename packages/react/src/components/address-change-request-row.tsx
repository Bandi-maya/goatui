"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type AddressChangeStatus = "pending" | "approved" | "declined";

export interface AddressChangeRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  from?: string;
  to?: string;
  status?: AddressChangeStatus;
}

const TONE: Record<AddressChangeStatus, string> = {
  pending: "border-warning/40 bg-warning/10 text-warning",
  approved: "border-success/40 bg-success/10 text-success",
  declined: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Address change request row: the old and new delivery address with the request state. */
export const AddressChangeRequestRow = React.forwardRef<HTMLDivElement, AddressChangeRequestRowProps>(function AddressChangeRequestRow(
  { className, from = "Flat 4B, Lotus Residency, Madhapur", to = "Reception, Orion Business Park, Gachibowli", status = "pending", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-xs text-muted-foreground line-through">{from}</p>
        <p className="break-words text-sm font-medium text-foreground">{to}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium capitalize", TONE[status])}>{status}</span>
    </div>
  );
});
