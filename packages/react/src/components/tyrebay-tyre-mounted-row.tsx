"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TyrebayTyreMountedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  mounted?: boolean;
}

/** Tyrebay tyre mounted row: the tyre and whether it is mounted. */
export const TyrebayTyreMountedRow = React.forwardRef<HTMLDivElement, TyrebayTyreMountedRowProps>(function TyrebayTyreMountedRow(
  { className, item = "Tyre, two two five forty R eighteen", note = "Mounted on the rim", mounted = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", mounted ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{mounted ? "Mounted" : "Not mounted"}</span>
    </div>
  );
});
