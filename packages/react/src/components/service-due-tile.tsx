"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ServiceDueTileProps extends React.HTMLAttributes<HTMLDivElement> {
  service?: string;
  dueInDays?: number;
  dueDate?: string;
  /** Odometer reading where service is due. */
  dueAtKm?: number;
  currentKm?: number;
}

const toneFor = (days: number) =>
  days < 0 ? "text-destructive" : days <= 14 ? "text-warning" : "text-success";

/** Service due countdown tile: days and distance until the next service. */
export const ServiceDueTile = React.forwardRef<HTMLDivElement, ServiceDueTileProps>(function ServiceDueTile(
  { className, service = "Oil change + inspection", dueInDays = 23, dueDate = "Dec 22", dueAtKm = 62000, currentKm = 61450, ...props }, ref
) {
  const kmLeft = dueAtKm - currentKm;
  const overdue = dueInDays < 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-xs font-medium uppercase tracking-wide text-muted-foreground">{service}</p>
      <p className={cn("mt-1 text-3xl font-semibold tabular-nums", toneFor(dueInDays))}>
        {overdue ? `${Math.abs(dueInDays)}d overdue` : `${dueInDays}d`}
      </p>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">
        Due {dueDate} · {dueAtKm.toLocaleString()} km ({kmLeft.toLocaleString()} km left)
      </p>
    </div>
  );
});
