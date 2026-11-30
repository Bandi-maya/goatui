"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Will the bins still have room when your group boards? */
export interface OverheadBinSpaceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onGateCheck"> {
  fillPct?: number;
  group?: string;
  onGateCheck?: () => void;
}

export const OverheadBinSpaceRow = React.forwardRef<HTMLDivElement, OverheadBinSpaceRowProps>(
  function OverheadBinSpaceRow(
    { className, fillPct = 55, group = "C", onGateCheck, ...props },
    ref
  ) {
    const [volunteered, setVolunteered] = React.useState(false);
    const outlook =
      fillPct < 60 ? "Room for your bag" : fillPct < 85 ? "Filling fast" : "Gate-check likely";
    const outlookTone =
      fillPct < 60
        ? "bg-success/10 text-success"
        : fillPct < 85
          ? "bg-warning/10 text-warning"
          : "bg-destructive/10 text-destructive";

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
          <p className="text-sm font-medium text-foreground">Overhead bins</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", outlookTone)}>
            {outlook}
          </span>
        </div>
        <span
          role="img"
          aria-label={`Bins about ${fillPct} percent full`}
          className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <span
            className="block h-full rounded-full bg-primary"
            style={{ width: `${Math.min(100, Math.max(0, fillPct))}%` }}
          />
        </span>
        <p className="mt-2 text-xs text-muted-foreground">
          About {fillPct}% full. Group {group} boards third, so space should hold.
        </p>
        {!volunteered ? (
          <button
            type="button"
            onClick={() => {
              setVolunteered(true);
              onGateCheck?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
          >
            Volunteer to gate-check
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            Volunteered: your bag rides free and comes out first.
          </p>
        )}
      </div>
    );
  }
);

export default OverheadBinSpaceRow;
