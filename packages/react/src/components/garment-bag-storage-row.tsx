"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GarmentBagStorageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  bag?: string;
  contents?: string;
  location?: string;
  released?: boolean;
}

/** Garment bag storage row: a bag number, what is inside and where it hangs while it waits. */
export const GarmentBagStorageRow = React.forwardRef<HTMLDivElement, GarmentBagStorageRowProps>(function GarmentBagStorageRow(
  { className, bag = "Bag 77", contents = "Two shirts and a jacket", location = "Rail C, hook 14", released = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{bag}</p>
        <p className="break-words text-xs text-muted-foreground">{contents}</p>
        <p className="break-words text-xs text-muted-foreground">{location}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", released ? "border-border bg-muted text-muted-foreground" : "border-primary/40 bg-primary/10 text-primary")}>{released ? "Released" : "In store"}</span>
    </div>
  );
});
