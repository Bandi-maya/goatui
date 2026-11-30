"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type TripApproval = "pending" | "approved" | "rejected";

export interface CorporateAccountTripRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  company?: string;
  passenger?: string;
  costCentre?: string;
  amount?: string;
  approval?: TripApproval;
}

const LABEL: Record<TripApproval, string> = { pending: "Awaiting approval", approved: "Approved", rejected: "Rejected" };
const TONE: Record<TripApproval, string> = {
  pending: "border-warning/40 bg-warning/10 text-warning",
  approved: "border-success/40 bg-success/10 text-success",
  rejected: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Corporate account trip row: a trip billed to a company account with passenger, cost centre and approval. */
export const CorporateAccountTripRow = React.forwardRef<HTMLDivElement, CorporateAccountTripRowProps>(function CorporateAccountTripRow(
  { className, company = "Northwind Traders", passenger = "Meera Rao", costCentre = "Cost centre 4410", amount = "$22.60", approval = "pending", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{company} <span className="text-xs font-normal tabular-nums text-muted-foreground">{amount}</span></p>
        <p className="break-words text-xs text-muted-foreground">{passenger} · {costCentre}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[approval])}>{LABEL[approval]}</span>
    </div>
  );
});
