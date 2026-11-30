"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TunnelboothRoofRackDeclaredRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  declared?: boolean;
}

/** Tunnelbooth roof rack declared row: the roof rack and whether it is declared. */
export const TunnelboothRoofRackDeclaredRow = React.forwardRef<HTMLDivElement, TunnelboothRoofRackDeclaredRowProps>(function TunnelboothRoofRackDeclaredRow(
  { className, item = "Roof rack, fitted", note = "Declared at the booth", declared = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", declared ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{declared ? "Declared" : "Not declared"}</span>
    </div>
  );
});
