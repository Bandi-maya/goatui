"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface OfferDeadlineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  listing?: string;
  deadline?: string;
  otherApplicants?: number;
  onOffer?: () => void;
}

/** Offer deadline row: when to decide on a listing and how many others are interested. */
export const OfferDeadlineRow = React.forwardRef<HTMLDivElement, OfferDeadlineRowProps>(function OfferDeadlineRow(
  { className, listing = "14B, Lakeview Residency", deadline = "Decide by Wed, 10 Dec, 6 PM", otherApplicants = 3, onOffer, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{listing}</p>
        <p className="break-words text-xs text-muted-foreground"><span className="font-medium text-warning">{deadline}</span> · <span className="tabular-nums">{otherApplicants}</span> other applicants</p>
      </div>
      <button type="button" onClick={onOffer} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}>
        Make offer
      </button>
    </div>
  );
});
