"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarberSpecialtyChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  specialty?: string;
  years?: number;
}

/** Barber specialty chip: a craft the barber is strong at, with years of practice. */
export const BarberSpecialtyChip = React.forwardRef<HTMLSpanElement, BarberSpecialtyChipProps>(function BarberSpecialtyChip(
  { className, specialty = "Skin fades", years = 8, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs", className)} {...props}>
      <span className="break-words font-medium text-foreground">{specialty}</span>
      <span className="tabular-nums text-muted-foreground">{years} yr</span>
    </span>
  );
});
