"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable, PlusIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface FeedingTimeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  petName?: string;
  times?: string[];
  /** Portions per meal, grams. */
  value?: number;
  defaultValue?: number;
  onChange?: (grams: number) => void;
  step?: number;
}

/** Feeding time tile: meal times with a portion stepper. */
export const FeedingTimeTile = React.forwardRef<HTMLDivElement, FeedingTimeTileProps>(function FeedingTimeTile(
  { className, petName = "Bruno", times = ["7:30", "13:00", "19:30"], value, defaultValue = 120, onChange, step = 10, ...props }, ref
) {
  const [grams, setGrams] = useControllable<number | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  const portion = grams ?? 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">Feeding · {petName}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {times.map((t) => (
          <span key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs tabular-nums text-foreground">{t}</span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" aria-label="Less food per meal" onClick={() => setGrams(Math.max(0, portion - step))} className={cn("flex size-8 items-center justify-center rounded-lg border border-border text-lg leading-none text-foreground", FOCUS_RING)}>-</button>
        <span className="min-w-16 text-center text-lg font-semibold tabular-nums text-foreground">{portion} g</span>
        <button type="button" aria-label="More food per meal" onClick={() => setGrams(portion + step)} className={cn("flex size-8 items-center justify-center rounded-lg border border-border text-foreground", FOCUS_RING)}>
          <PlusIcon size={13} />
        </button>
        <span className="text-xs text-muted-foreground">per meal</span>
      </div>
    </div>
  );
});
