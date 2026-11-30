"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TyreTreadDepthTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  position?: string;
  depthMm?: number;
  legalMm?: number;
}

/** Tyre tread depth tile: tread depth in mm against the legal minimum, warning below 3 mm. */
export const TyreTreadDepthTile = React.forwardRef<HTMLDivElement, TyreTreadDepthTileProps>(function TyreTreadDepthTile(
  { className, position = "Front left", depthMm = 3.4, legalMm = 1.6, ...props }, ref
) {
  const illegal = depthMm <= legalMm;
  const soon = !illegal && depthMm < 3;
  const label = illegal ? "Below legal limit" : soon ? "Replace soon" : "Good";
  const tone = illegal ? "text-destructive" : soon ? "text-warning" : "text-success";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">{position}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{depthMm} mm</p>
      <p className={cn("mt-1 text-sm font-semibold", tone)}>{label}</p>
      <p className="text-xs tabular-nums text-muted-foreground">Legal minimum {legalMm} mm</p>
    </div>
  );
});
