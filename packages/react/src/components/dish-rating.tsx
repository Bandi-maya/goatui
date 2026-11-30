"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DishRatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  /** Display only. Renders as an image with a text label. */
  readOnly?: boolean;
  /** Number of reviews, shown next to the stars. */
  count?: number;
}

const Star = ({ on }: { on: boolean }) => (
  <svg aria-hidden viewBox="0 0 20 20" className={cn("size-5", on ? "fill-primary stroke-primary" : "fill-none stroke-muted-foreground")} strokeWidth="1.5" strokeLinejoin="round">
    <path d="M10 2.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7z" />
  </svg>
);

/** Star rating for dishes. Interactive mode is a radiogroup with arrow keys; read-only mode is an image with a text label. Pressing the current value clears it. */
const DishRating = React.forwardRef<HTMLDivElement, DishRatingProps>(({ value, defaultValue = 0, onValueChange, max = 5, readOnly = false, count, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const set = (n: number) => {
    if (value === undefined) setInner(n);
    onValueChange?.(n);
  };
  const suffix = count !== undefined ? <span className="ml-1.5 text-xs tabular-nums text-muted-foreground">({count})</span> : null;
  if (readOnly) {
    return (
      <div ref={ref} className={cn("inline-flex items-center", className)} {...props}>
        <span role="img" aria-label={`Rated ${v} out of ${max}`} className="inline-flex">
          {Array.from({ length: max }, (_, i) => <Star key={i} on={i < Math.round(v)} />)}
        </span>
        {suffix}
      </div>
    );
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); set(Math.min(max, v + 1)); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); set(Math.max(0, v - 1)); }
  };
  return (
    <div ref={ref} role="radiogroup" aria-label="Rating" onKeyDown={onKey} className={cn("inline-flex items-center", className)} {...props}>
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1;
        return (
          <button key={n} type="button" role="radio" aria-checked={v === n} aria-label={`${n} star${n === 1 ? "" : "s"}`} tabIndex={v === n || (v === 0 && n === 1) ? 0 : -1} onClick={() => set(v === n ? 0 : n)} className="cursor-pointer rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Star on={n <= v} />
          </button>
        );
      })}
      {suffix}
    </div>
  );
});
DishRating.displayName = "DishRating";

export { DishRating };
