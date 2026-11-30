"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GroomingAppointmentRowProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  service?: string;
  salon?: string;
  date?: string;
  time?: string;
  price?: string;
}

/** Grooming appointment row: service, salon, slot and price. */
export const GroomingAppointmentRow = React.forwardRef<HTMLDivElement, GroomingAppointmentRowProps>(function GroomingAppointmentRow(
  { className, petName = "Bruno", service = "Full groom + nail trim", salon = "Wag & Wash", date = "Dec 3", time = "10:00", price = "Rs 1,800", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="grid w-11 shrink-0 place-items-center rounded-lg border border-border bg-muted px-1 py-1.5 text-center">
        <span className="text-xs font-semibold tabular-nums text-foreground">{date}</span>
        <span className="text-[10px] tabular-nums text-muted-foreground">{time}</span>
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{service}</p>
        <p className="break-words text-xs text-muted-foreground">{petName} · {salon}</p>
      </div>
      <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">{price}</span>
    </div>
  );
});
