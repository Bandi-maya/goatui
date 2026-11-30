"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ParcelWeightSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  parcel?: string;
  weightKg?: number;
  lengthCm?: number;
  widthCm?: number;
  heightCm?: number;
}

/** Parcel weight and size row: weight and dimensions, flagged oversize above 30 kg or 100 cm. */
export const ParcelWeightSizeRow = React.forwardRef<HTMLDivElement, ParcelWeightSizeRowProps>(function ParcelWeightSizeRow(
  { className, parcel = "Parcel 1 of 2, kitchen boxes", weightKg = 12.4, lengthCm = 60, widthCm = 40, heightCm = 35, ...props }, ref
) {
  const oversize = weightKg > 30 || Math.max(lengthCm, widthCm, heightCm) > 100;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{parcel}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{weightKg} kg · {lengthCm} x {widthCm} x {heightCm} cm</p>
      </div>
      {oversize ? <span className="shrink-0 rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">Oversize</span> : null}
    </div>
  );
});
