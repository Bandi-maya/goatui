"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface NextOfKinOnFileRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  contact?: string;
  note?: string;
  onFile?: boolean;
}

/** Next of kin on file row: the contact held and whether it is on file. */
export const NextOfKinOnFileRow = React.forwardRef<HTMLDivElement, NextOfKinOnFileRowProps>(function NextOfKinOnFileRow(
  { className, contact = "Sunita Bandi, sister", note = "Phone number held", onFile = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{contact}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", onFile ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{onFile ? "On file" : "Missing"}</span>
    </div>
  );
});
