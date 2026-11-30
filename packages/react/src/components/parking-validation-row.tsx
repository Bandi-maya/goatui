"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ParkingStatus = "pending" | "validated" | "expired";

export interface ParkingValidationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Car park name. */
  carPark: string;
  /** Ticket reference text. */
  ticket: string;
  /** Validation state. */
  status: ParkingStatus;
  /** Time the validation covers until, for example 6:00 pm. */
  until?: string;
  /** Called when Validate ticket is pressed. */
  onValidate?: () => void;
}

/** A parking validation row. Car park and ticket, a state in words (Not validated, Validated until 6:00 pm, Validation expired) with a mark, and a Validate ticket button until it is done. The parent says whether it has expired. */
const ParkingValidationRow = React.forwardRef<HTMLDivElement, ParkingValidationRowProps>(({ carPark, ticket, status, until, onValidate, className, ...props }, ref) => {
  const word = status === "validated" ? `Validated${until ? ` until ${until}` : ""}` : status === "expired" ? "Validation expired" : "Not validated";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", status === "validated" ? "border-border" : "border-dashed border-foreground", className)} {...props}>
      <div className="min-w-[10rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{carPark}</p>
        <p className="text-xs text-muted-foreground">Ticket {ticket}</p>
        <p role="status" className={cn("mt-1 inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", status === "validated" ? "border-border bg-muted text-foreground" : status === "expired" ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>{status === "validated" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p>
      </div>
      {status !== "validated" && <button type="button" onClick={onValidate} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Validate ticket</button>}
    </div>
  );
});
ParkingValidationRow.displayName = "ParkingValidationRow";

export { ParkingValidationRow };
