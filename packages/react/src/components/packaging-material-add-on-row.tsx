"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PackagingMaterialAddOnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  pack?: string;
  detail?: string;
  price?: string;
  added?: boolean;
  onAddedChange?: (added: boolean) => void;
}

/** Packaging material add on row: a box, tape or padding pack for the counter, with price and an add toggle. */
export const PackagingMaterialAddOnRow = React.forwardRef<HTMLDivElement, PackagingMaterialAddOnRowProps>(function PackagingMaterialAddOnRow(
  { className, pack = "Small box with tape", detail = "Flat packed, 25 x 20 x 10 cm", price = "$2.50", added = false, onAddedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(added);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{pack} <span className="text-xs font-normal tabular-nums text-muted-foreground">{price}</span></p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onAddedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Added" : "Add"}</button>
    </div>
  );
});
