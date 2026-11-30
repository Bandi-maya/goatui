"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const STAGES = ["Wash", "Rinse", "Spin", "Done"] as const;
type Stage = (typeof STAGES)[number];

/** Washing machine mid-cycle: stage tracker, time left, pause. */
export interface WasherCycleCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPause"> {
  loadLabel?: string;
  stage?: Stage;
  minutesLeft?: number;
  onPause?: (paused: boolean) => void;
}

export const WasherCycleCard = React.forwardRef<HTMLDivElement, WasherCycleCardProps>(
  function WasherCycleCard(
    {
      className,
      loadLabel = "Cottons, 40°",
      stage = "Rinse",
      minutesLeft = 24,
      onPause,
      ...props
    },
    ref
  ) {
    const [paused, setPaused] = React.useState(false);
    const stageIndex = STAGES.indexOf(stage);
    const pct = Math.round(((stageIndex + 0.5) / STAGES.length) * 100);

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
          <p className="truncate text-sm font-medium text-foreground">{loadLabel}</p>
          <span
            role="status"
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
              paused ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
            )}
          >
            {paused ? "Paused" : `${minutesLeft} min left`}
          </span>
        </div>
        <ol className="mt-3 flex items-center gap-1">
          {STAGES.map((s, i) => {
            const done = i < stageIndex;
            const current = i === stageIndex;
            return (
              <li
                key={s}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "flex flex-1 items-center gap-1 rounded-md border px-1.5 py-1",
                  current
                    ? "border-primary/60 bg-primary/10"
                    : done
                      ? "border-transparent bg-success/10"
                      : "border-border bg-background"
                )}
              >
                <span
                  className={cn(
                    "mx-auto truncate text-[10px] font-medium",
                    current ? "text-primary" : done ? "text-success" : "text-muted-foreground"
                  )}
                >
                  {done ? <CheckIcon className="mr-0.5 inline h-2.5 w-2.5" /> : null}
                  {s}
                </span>
              </li>
            );
          })}
        </ol>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Cycle progress"
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
        >
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => {
            const next = !paused;
            setPaused(next);
            onPause?.(next);
          }}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
        >
          {paused ? "Resume cycle" : "Pause"}
        </button>
      </div>
    );
  }
);

export default WasherCycleCard;
