"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Unusual-usage insight for a device, with an optional action. */
export interface DeviceUsageInsightCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  device?: string;
  insight?: string;
  detail?: string;
  suggestion?: string;
  onApply?: () => void;
  onIgnore?: () => void;
}

export const DeviceUsageInsightCard = React.forwardRef<HTMLDivElement, DeviceUsageInsightCardProps>(
  function DeviceUsageInsightCard(
    {
      className,
      device = "Living room AC",
      insight = "ran 6h longer than usual this week",
      detail = "Mostly between 1 and 4 PM, the hottest hours.",
      suggestion = "Pre-cool at 12:30 on off-peak instead?",
      onApply,
      onIgnore,
      ...props
    },
    ref
  ) {
    const [state, setState] = React.useState<"idle" | "applied" | "ignored">("idle");

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-warning">
          Insight
        </span>
        <p className="mt-2 text-sm leading-relaxed text-foreground">
          <span className="font-medium">{device}</span> {insight}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
        {state === "idle" ? (
          <>
            <p className="mt-2 text-xs text-primary">{suggestion}</p>
            <div className="mt-2.5 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setState("applied");
                  onApply?.();
                }}
                className="rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
              >
                Set it up
              </button>
              <button
                type="button"
                onClick={() => {
                  setState("ignored");
                  onIgnore?.();
                }}
                className="rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
              >
                Ignore
              </button>
            </div>
          </>
        ) : (
          <p role="status" className="mt-2.5 text-xs text-muted-foreground">
            {state === "applied" ? "Schedule created for 12:30 PM." : "Got it, we will not repeat this one."}
          </p>
        )}
      </div>
    );
  }
);

export default DeviceUsageInsightCard;
