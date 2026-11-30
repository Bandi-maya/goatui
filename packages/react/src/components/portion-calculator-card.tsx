"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

export type ActivityLevel = "low" | "normal" | "high";

const ACTIVITY_FACTOR: Record<ActivityLevel, number> = { low: 0.8, normal: 1, high: 1.25 };

/** Daily food portion computed from weight and activity level. */
export interface PortionCalculatorCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  petName?: string;
  defaultWeightKg?: number;
  defaultActivity?: ActivityLevel;
  gramsPerKg?: number;
  onChange?: (gramsPerDay: number) => void;
}

export const PortionCalculatorCard = React.forwardRef<HTMLDivElement, PortionCalculatorCardProps>(
  function PortionCalculatorCard(
    {
      className,
      petName = "Bruno",
      defaultWeightKg = 28,
      defaultActivity = "normal",
      gramsPerKg = 12,
      onChange,
      ...props
    },
    ref
  ) {
    const [weight, setWeight] = React.useState(defaultWeightKg);
    const [activity, setActivity] = React.useState<ActivityLevel>(defaultActivity);
    const grams = Math.round(weight * gramsPerKg * ACTIVITY_FACTOR[activity]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">How much to feed {petName}</h4>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Weight</span>
          <span className="inline-flex items-center gap-2">
            <button
              type="button"
              aria-label="Decrease weight"
              onClick={() => setWeight((w) => Math.max(1, w - 1))}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground"
            >
              <MinusIcon className="h-3.5 w-3.5" />
            </button>
            <span className="w-14 text-center text-sm font-semibold text-foreground tabular-nums">
              {weight} kg
            </span>
            <button
              type="button"
              aria-label="Increase weight"
              onClick={() => setWeight((w) => w + 1)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground"
            >
              <PlusIcon className="h-3.5 w-3.5" />
            </button>
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-sm text-muted-foreground">Activity</span>
          <span className="inline-flex gap-1">
            {(["low", "normal", "high"] as ActivityLevel[]).map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={activity === a}
                onClick={() => setActivity(a)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs capitalize transition-colors",
                  activity === a
                    ? "border-primary bg-primary/10 font-medium text-foreground"
                    : "border-border text-muted-foreground"
                )}
              >
                {a}
              </button>
            ))}
          </span>
        </div>
        <div className="mt-3 rounded-md bg-primary/10 px-3 py-2.5 text-center">
          <p className="text-lg font-semibold text-foreground tabular-nums">{grams} g / day</p>
          <p className="text-[11px] text-muted-foreground">split across the day's meals</p>
        </div>
        <button
          type="button"
          className="mt-2 w-full rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
          onClick={() => onChange?.(grams)}
        >
          Apply to feeding plan
        </button>
      </div>
    );
  }
);

export default PortionCalculatorCard;
