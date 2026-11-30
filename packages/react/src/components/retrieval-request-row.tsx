"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RetrievalRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  plate?: string;
  ticketNumber?: string;
  requestedAt?: string;
  etaMinutes?: number;
  status?: "fetching" | "at-stand" | "delivered";
}

const STATUS_META = {
  fetching: { label: "Fetching", tone: "bg-primary/10 text-primary" },
  "at-stand": { label: "At the stand", tone: "bg-success/10 text-success" },
  delivered: { label: "Delivered", tone: "bg-muted text-muted-foreground" },
} as const;

/** Vehicle retrieval request row: valet pull request with ETA. */
export const RetrievalRequestRow = React.forwardRef<HTMLDivElement, RetrievalRequestRowProps>(function RetrievalRequestRow(
  {
    className,
    plate = "KA 05 MJ 4412",
    ticketNumber = "A-0237",
    requestedAt = "9:58 PM",
    etaMinutes = 6,
    status = "fetching",
    ...props
  },
  ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          {plate} <span className="font-normal text-muted-foreground">· ticket {ticketNumber}</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">
          Requested {requestedAt}
          {status === "fetching" && <> · ETA <span className="font-medium tabular-nums text-foreground">{etaMinutes} min</span></>}
        </p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
    </div>
  );
});
