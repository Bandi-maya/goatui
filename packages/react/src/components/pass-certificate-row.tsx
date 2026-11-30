"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PassCertificateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  reference?: string;
  note?: string;
  issued?: boolean;
}

/** Pass certificate row: the pass certificate reference and whether it has been issued. */
export const PassCertificateRow = React.forwardRef<HTMLDivElement, PassCertificateRowProps>(function PassCertificateRow(
  { className, reference = "Certificate ending 7406", note = "Valid for two years from the pass", issued = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{reference}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", issued ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{issued ? "Issued" : "Not issued"}</span>
    </div>
  );
});
