"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The weekly water change. */
export interface TankWaterChangeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  day?: string;
  percent?: number;
}

export const TankWaterChangeRow = React.forwardRef<HTMLDivElement, TankWaterChangeRowProps>(
  function TankWaterChangeRow({ className, day = "Sunday", percent = 25, ...props }, ref) {
    const [done, setDone] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Water change</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            every {day}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A quarter out, fresh in, conditioner in the new water; {percent}% every {day}.
        </p>
        <button
          type="button"
          aria-pressed={done}
          onClick={() => setDone((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            done ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {done ? "Done this week" : "Mark it done"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? "Bucket away till next " + day + "; the filter bacteria stay put."
            : "The siphon lives under the stand; match the temperature as you refill."}
        </p>
      </div>
    );
  }
);

export default TankWaterChangeRow;
