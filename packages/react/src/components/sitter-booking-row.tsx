"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface SitterBookingRowProps extends React.HTMLAttributes<HTMLDivElement> {
  sitter?: string;
  dates?: string;
  nights?: number;
  ratePerNight?: string;
  status?: "requested" | "confirmed" | "completed";
}

const STATUS_CLS = {
  requested: "bg-warning/15 text-warning",
  confirmed: "bg-success/15 text-success",
  completed: "bg-muted text-muted-foreground",
} as const;

/** Pet sitter booking row: sitter, dates, nights, rate and status. */
export const SitterBookingRow = React.forwardRef<HTMLDivElement, SitterBookingRowProps>(function SitterBookingRow(
  { className, sitter = "Divya Menon", dates = "Dec 24 - Dec 28", nights = 4, ratePerNight = "Rs 800", status = "confirmed", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <InitialsAvatar name={sitter} size={30} className="grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground" />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{sitter}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{dates} · {nights} nights · {ratePerNight}/night</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize", STATUS_CLS[status])}>{status}</span>
    </div>
  );
});
