"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ParcelDeclaredValueTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  declared?: number;
  coverLimit?: number;
}

/** Parcel declared value tile: declared value against the carrier cover limit, warning when over it. */
export const ParcelDeclaredValueTile = React.forwardRef<HTMLDivElement, ParcelDeclaredValueTileProps>(function ParcelDeclaredValueTile(
  { className, declared = 18000, coverLimit = 25000, ...props }, ref
) {
  const over = declared > coverLimit;
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Declared value</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{declared.toLocaleString("en-IN")}</p>
      <p className={cn("mt-1 break-words text-xs tabular-nums", over ? "text-destructive" : "text-muted-foreground")}>
        {over ? `${(declared - coverLimit).toLocaleString("en-IN")} above the cover limit of ${coverLimit.toLocaleString("en-IN")}` : `Covered up to ${coverLimit.toLocaleString("en-IN")}`}
      </p>
    </div>
  );
});
