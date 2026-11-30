"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface SegmentedPagerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  segments?: string[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
}

/** Segmented tab pager: segments with a sliding active indicator. */
export const SegmentedPager = React.forwardRef<HTMLDivElement, SegmentedPagerProps>(function SegmentedPager(
  { className, segments = [], value, defaultValue = 0, onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<number>(value, defaultValue, onValueChange);
  const n = Math.max(1, segments.length);
  return (
    <div ref={ref} role="tablist" className={cn("relative flex w-full max-w-sm rounded-full bg-muted p-1", className)} {...props}>
      <span
        aria-hidden="true"
        style={{ width: `calc(${100 / n}% - 4px)`, transform: `translateX(${active * 100}%)` }}
        className="absolute inset-y-1 left-1 rounded-full bg-card shadow-sm transition-transform duration-200 ease-out motion-reduce:transition-none"
      />
      {segments.map((s, i) => (
        <button
          key={s}
          type="button"
          role="tab"
          aria-selected={active === i}
          onClick={() => setActive(i)}
          className={cn(
            "relative z-10 flex-1 rounded-full py-1.5 text-sm transition-colors duration-150 ease-out motion-reduce:transition-none",
            active === i ? "font-semibold text-foreground" : "text-muted-foreground",
            FOCUS_RING
          )}
        >
          {s}
        </button>
      ))}
    </div>
  );
});
