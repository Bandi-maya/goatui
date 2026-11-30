"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TrainingCertificateExpiryRowProps extends Base {
  certificate: string;
  /** Days until it expires. Zero or negative once expired. */
  daysLeft: number;
}

/** Training certificate row. Says Valid, Renew soon or Expired, with the days in words. */
export const TrainingCertificateExpiryRow = React.forwardRef<HTMLDivElement, TrainingCertificateExpiryRowProps>(({ certificate, daysLeft, className, label, ...props }, ref) => {
  const abs = Math.abs(daysLeft);
  const unit = abs === 1 ? "day" : "days";
  const when = daysLeft === 0 ? "Expires today" : daysLeft > 0 ? `Expires in ${daysLeft} ${unit}` : `Expired ${abs} ${unit} ago`;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? certificate}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{when}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", daysLeft < 0 ? "bg-destructive/15" : daysLeft <= 30 ? "bg-warning/20" : "bg-success/15")}>{daysLeft < 0 ? "Expired" : daysLeft <= 30 ? "Renew soon" : "Valid"}</span>
    </div>
  );
});
TrainingCertificateExpiryRow.displayName = "TrainingCertificateExpiryRow";
