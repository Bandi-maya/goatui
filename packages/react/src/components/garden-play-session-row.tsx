"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Gentle play in a secure garden, for older dogs. */
export interface GardenPlaySessionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  length?: string;
  price?: string;
  garden?: string;
}

export const GardenPlaySessionRow = React.forwardRef<HTMLDivElement, GardenPlaySessionRowProps>(
  function GardenPlaySessionRow(
    {
      className,
      length = "thirty minutes",
      price = "£14",
      garden = "secure six-foot fencing and shade all afternoon",
      ...props
    },
    ref
  ) {
    const [held, setHeld] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Garden play</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {length}, {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          For older dogs who love company more than distance: sniffing games and gentle play in our garden, {garden}.
        </p>
        <button
          type="button"
          aria-pressed={held}
          onClick={() => setHeld((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            held ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {held ? "Tuesday slot held" : "Hold a Tuesday slot"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {held
            ? "Held until 6pm today. Confirm it and the squeaky tunnel comes out."
            : "Everything goes at your dog's pace, with as many sit-downs as needed."}
        </p>
      </div>
    );
  }
);

export default GardenPlaySessionRow;
