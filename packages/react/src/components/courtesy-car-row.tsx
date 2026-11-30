"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A runaround while yours is with us. */
export interface CourtesyCarRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  car?: string;
  note?: string;
}

export const CourtesyCarRow = React.forwardRef<HTMLDivElement, CourtesyCarRowProps>(
  function CourtesyCarRow(
    {
      className,
      price = "free with any repair over £150",
      car = "Percy the Panda, our much-loved little runaround",
      note = "Fuel it like your own and bring it back when yours is ready.",
      ...props
    },
    ref
  ) {
    const [reserved, setReserved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Courtesy car</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Bigger job? You won't be stuck: {car} is yours for the duration.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={reserved}
          onClick={() => setReserved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            reserved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {reserved ? "Percy reserved" : "Reserve the runaround"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reserved
            ? "Reserved alongside your booking. The paperwork is a signature and nothing more."
            : "He's no head-turner, but he starts first time, every time."}
        </p>
      </div>
    );
  }
);

export default CourtesyCarRow;
