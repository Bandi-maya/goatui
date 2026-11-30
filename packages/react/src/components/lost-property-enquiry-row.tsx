"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type LostPropertyStatus = "logged" | "found" | "closed";

export interface LostPropertyEnquiryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  detail?: string;
  status?: LostPropertyStatus;
  onChase?: () => void;
}

const LABEL: Record<LostPropertyStatus, string> = { logged: "Logged", found: "Found", closed: "Closed" };
const TONE: Record<LostPropertyStatus, string> = {
  logged: "border-primary/40 bg-primary/10 text-primary",
  found: "border-success/40 bg-success/10 text-success",
  closed: "border-border bg-muted text-muted-foreground",
};

/** Lost property enquiry row: something left on a bus, where it was lost and the state of the enquiry. */
export const LostPropertyEnquiryRow = React.forwardRef<HTMLDivElement, LostPropertyEnquiryRowProps>(function LostPropertyEnquiryRow(
  { className, item = "Black rucksack with a laptop inside", detail = "Route 42, Fri 28 Nov, upper deck", status = "logged", onChase, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold", TONE[status])}>{LABEL[status]}</span>
      {status === "logged" ? <button type="button" onClick={onChase} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Chase</button> : null}
    </div>
  );
});
