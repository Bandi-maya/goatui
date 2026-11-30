"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarmentRailReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rail position, for example Rail B, slot 14. */
  position: string;
  /** Ticket number. */
  ticket: string;
  /** Garment name. */
  garment: string;
  /** Balance due. Zero or less means paid. */
  balance: number;
  /** Currency symbol. */
  currency?: string;
  /** Called when Hand over is pressed. */
  onHandOver?: () => void;
}

/** A pickup ready rail row. Rail position, ticket and garment, and the payment state in words (Ready, paid or Ready, balance due 12.00) with a frame from the success and warning tokens, and a Hand over button. */
const GarmentRailReadyRow = React.forwardRef<HTMLDivElement, GarmentRailReadyRowProps>(({ position, ticket, garment, balance, currency = "", onHandOver, className, ...props }, ref) => {
  const paid = balance <= 0;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", paid ? "border-success" : "border-warning", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{position}</p><p className="text-xs text-muted-foreground"><span className="font-mono">{ticket}</span>, {garment}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{paid && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{paid ? "Ready, paid" : `Ready, balance due ${currency}${balance.toFixed(2)}`}</p></div>
      {onHandOver && <button type="button" onClick={onHandOver} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Hand over</button>}
    </div>
  );
});
GarmentRailReadyRow.displayName = "GarmentRailReadyRow";

export { GarmentRailReadyRow };
