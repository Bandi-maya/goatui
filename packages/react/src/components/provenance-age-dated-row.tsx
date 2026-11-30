"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ProvenanceAgeDatedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  dated?: boolean;
}

/** Provenance age dated row: the age and whether it is dated. */
export const ProvenanceAgeDatedRow = React.forwardRef<HTMLDivElement, ProvenanceAgeDatedRowProps>(function ProvenanceAgeDatedRow(
  { className, item = "Oak chest, late nineteenth century", note = "Dated from the joints", dated = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", dated ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{dated ? "Dated" : "Not dated"}</span>
    </div>
  );
});
