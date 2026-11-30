"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Tonight's sky: cloud cover, moon brightness and the best hour to look up. */
export interface StargazingConditionsRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRemind"> {
  cloudCoverPct?: number;
  moonLabel?: string;
  bestHourLabel?: string;
  onRemind?: (on: boolean) => void;
}

export const StargazingConditionsRow = React.forwardRef<HTMLDivElement, StargazingConditionsRowProps>(
  function StargazingConditionsRow(
    {
      className,
      cloudCoverPct = 12,
      moonLabel = "thin crescent, sets early",
      bestHourLabel = "11 PM - 2 AM",
      onRemind,
      ...props
    },
    ref
  ) {
    const [remind, setRemind] = React.useState(false);
    const verdict =
      cloudCoverPct <= 20 ? "Great night" : cloudCoverPct <= 50 ? "Decent night" : "Skip tonight";
    const verdictTone =
      cloudCoverPct <= 20
        ? "bg-success/10 text-success"
        : cloudCoverPct <= 50
          ? "bg-warning/10 text-warning"
          : "bg-muted text-muted-foreground";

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
          <p className="text-sm font-medium text-foreground">Stargazing tonight</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", verdictTone)}>
            {verdict}
          </span>
        </div>
        <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Clouds</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{cloudCoverPct}%</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Moon</dt>
            <dd className="text-sm font-semibold text-foreground">{moonLabel.split(",")[0]}</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Best</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{bestHourLabel}</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">Moon: {moonLabel}.</p>
        <button
          type="button"
          aria-pressed={remind}
          onClick={() => {
            setRemind(!remind);
            onRemind?.(!remind);
          }}
          className={cn(
            "mt-2 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            remind
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          <BellIcon className="h-3 w-3" /> {remind ? "Reminder on" : "Remind me at 11 PM"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {remind ? "A ping lands when the sky is darkest." : "No reminder set."}
        </p>
      </div>
    );
  }
);

export default StargazingConditionsRow;
