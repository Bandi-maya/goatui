"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StarIcon, useControllable } from "../lib/bff-shared";

export interface StarRatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  /** Display only, no interaction. */
  readOnly?: boolean;
  /** Accessible name. */
  label?: string;
}

/** Star rating as a radio group. Arrow keys change the value, hover previews it. */
const StarRating = React.forwardRef<HTMLDivElement, StarRatingProps>(
  ({ value, defaultValue = 0, onValueChange, max = 5, readOnly, label = "Rating", className, ...props }, ref) => {
    const [v, setV] = useControllable(value, defaultValue, onValueChange);
    const [hover, setHover] = React.useState(0);
    const shown = hover || v;
    const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
    if (readOnly)
      return (
        <div ref={ref} role="img" aria-label={`${label}: ${v} of ${max}`} className={cn("inline-flex gap-0.5 text-primary", className)} {...props}>
          {Array.from({ length: max }, (_, i) => (
            <StarIcon key={i} filled={i < v} className="h-5 w-5" />
          ))}
        </div>
      );
    return (
      <div ref={ref} role="radiogroup" aria-label={label} onMouseLeave={() => setHover(0)} className={cn("inline-flex", className)} {...props}>
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1;
          return (
            <button
              key={n}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={v === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              tabIndex={v === n || (v === 0 && n === 1) ? 0 : -1}
              onMouseEnter={() => setHover(n)}
              onClick={() => setV(v === n ? 0 : n)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const next = Math.min(max, Math.max(1, (v || 0) + d));
                setV(next);
                refs.current[next - 1]?.focus();
              }}
              className={cn("grid h-11 w-9 place-items-center rounded-lg transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-90", n <= shown ? "text-primary" : "text-muted-foreground/50")}
            >
              <StarIcon filled={n <= shown} className="h-6 w-6" />
            </button>
          );
        })}
      </div>
    );
  }
);
StarRating.displayName = "StarRating";
export { StarRating };
