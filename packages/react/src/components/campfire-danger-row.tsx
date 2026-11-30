"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const LEVELS = ["Low", "Moderate", "High", "Very high", "Extreme"] as const;

/** Fire danger rating for the campsite, with the wind that makes it worse. */
export interface CampfireDangerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAck"> {
  /** 1-5. */
  level?: number;
  gustLabel?: string;
  onAck?: () => void;
}

export const CampfireDangerRow = React.forwardRef<HTMLDivElement, CampfireDangerRowProps>(
  function CampfireDangerRow(
    { className, level = 3, gustLabel = "gusts to 30 km/h after 4 PM", onAck, ...props },
    ref
  ) {
    const clamped = Math.min(5, Math.max(1, Math.round(level)));
    const [acked, setAcked] = React.useState(false);
    const fillTone =
      clamped <= 2 ? "bg-success" : clamped === 3 ? "bg-warning" : "bg-destructive";
    const textTone =
      clamped <= 2 ? "text-success" : clamped === 3 ? "text-warning" : "text-destructive";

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
          <p className="text-sm font-medium text-foreground">Campfire danger</p>
          <span className={cn("text-xs font-semibold", textTone)}>{LEVELS[clamped - 1]}</span>
        </div>
        <div
          role="img"
          aria-label={`Fire danger ${LEVELS[clamped - 1]}, level ${clamped} of 5`}
          className="mt-2 flex gap-1"
        >
          {LEVELS.map((name, i) => (
            <span
              key={name}
              className={cn("h-1.5 flex-1 rounded-full", i < clamped ? fillTone : "bg-muted")}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {gustLabel}. {clamped >= 4 ? "Skip the campfire tonight." : "Keep water nearby and douse it cold."}
        </p>
        {!acked ? (
          <button
            type="button"
            onClick={() => {
              setAcked(true);
              onAck?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            <CheckIcon className="h-3 w-3" /> Understood
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            Noted: {LEVELS[clamped - 1].toLowerCase()} fire danger tonight.
          </p>
        )}
      </div>
    );
  }
);

export default CampfireDangerRow;
