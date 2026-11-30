"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type ClaimStatus = "waiting" | "on-belt" | "collected";

export interface CarouselBaggageClaimRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  flight?: string;
  origin?: string;
  carousel?: string;
  status?: ClaimStatus;
}

const LABEL: Record<ClaimStatus, string> = { waiting: "Bags on the way", "on-belt": "Bags on the belt", collected: "Collected" };
const TONE: Record<ClaimStatus, string> = {
  waiting: "border-border bg-muted text-muted-foreground",
  "on-belt": "border-success/40 bg-success/10 text-success",
  collected: "border-primary/40 bg-primary/10 text-primary",
};

/** Carousel baggage claim row: which belt to go to for a flight and whether the bags are out yet. */
export const CarouselBaggageClaimRow = React.forwardRef<HTMLDivElement, CarouselBaggageClaimRowProps>(function CarouselBaggageClaimRow(
  { className, flight = "AI 506", origin = "Delhi", carousel = "7", status = "on-belt", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted px-1.5 text-sm font-bold text-foreground" aria-label={`Carousel ${carousel}`}>{carousel}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{flight} from {origin}</p>
        <p className="text-xs text-muted-foreground">Carousel {carousel}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[status])}>{LABEL[status]}</span>
    </div>
  );
});
