"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopBoothsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Listening booths with whether each is in use. */
  booths: VinylshopBooth[];
}

export interface VinylshopBooth {
  id: string;
  /** Booth as written, such as Booth 1. */
  label: string;
  /** True when the booth is in use. */
  inUse: boolean;
}

/** A listening booths row. A round tile for each booth with the word in use or free, solid when in use and an outline when free, and a line in words (Booths 2 of 3 in use). States are props from the counter, display only, nothing is advised. */
const VinylshopBoothsRow = React.forwardRef<HTMLDivElement, VinylshopBoothsRowProps>(({ booths, className, ...props }, ref) => {
  const n = booths.filter((b) => b.inUse).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{booths.map((b) => (<li key={b.id} className={cn("flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-foreground text-xs font-bold", b.inUse ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{b.label}</span><span className="text-[10px] font-semibold">{b.inUse ? "in use" : "free"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{booths.length === 0 ? "Booths none listed" : `Booths ${n} of ${booths.length} in use`}</p>
    </div>
  );
});
VinylshopBoothsRow.displayName = "VinylshopBoothsRow";

export { VinylshopBoothsRow };
