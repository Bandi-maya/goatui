"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FishmongerstallIceBedBuiltRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  built?: boolean;
}

/** Fishmongerstall ice bed built row: the ice bed and whether it is built. */
export const FishmongerstallIceBedBuiltRow = React.forwardRef<HTMLDivElement, FishmongerstallIceBedBuiltRowProps>(function FishmongerstallIceBedBuiltRow(
  { className, item = "Ice bed, front counter", note = "Heaped with fresh flakes", built = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", built ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{built ? "Built" : "Not built"}</span>
    </div>
  );
});
