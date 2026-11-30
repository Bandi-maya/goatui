"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface StarRatingPropsExtra2 extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  /** 0-5 in 0.5 steps. Omit onChange for read-only display. */
  onChange?: (value: number) => void;
  size?: number;
}

function Star({ fill, size }: { fill: number; size: number }) {
  const id = React.useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <defs>
        <clipPath id={id}><rect x="0" y="0" width={24 * Math.max(0, Math.min(1, fill))} height="24" /></clipPath>
      </defs>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" className="fill-muted" />
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" className="fill-warning" clipPath={`url(#${id})`} />
    </svg>
  );
}

/** Star rating with half steps: click a star's left/right half or use arrow keys. */
export const StarRatingExtra2 = React.forwardRef<HTMLDivElement, StarRatingPropsExtra2>(function StarRatingExtra2(
  { className, value, defaultValue = 3.5, onChange, size = 20, ...props }, ref
) {
  const [ratingRaw, setRating] = useControllable<number | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  const rating = Math.max(0, Math.min(5, ratingRaw ?? defaultValue));
  const interactive = Boolean(onChange);
  return (
    <div
      ref={ref}
      role={interactive ? "slider" : "img"}
      aria-label={`Rating: ${rating} out of 5 stars`}
      {...(interactive ? { "aria-valuemin": 0, "aria-valuemax": 5, "aria-valuenow": rating, "aria-orientation": "horizontal" as const, tabIndex: 0 } : {})}
      onKeyDown={interactive ? (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setRating(Math.min(5, rating + 0.5)); }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setRating(Math.max(0, rating - 0.5)); }
      } : undefined}
      className={cn("inline-flex items-center gap-0.5", interactive && cn("rounded-md", FOCUS_RING), className)}
      {...props}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          onClick={interactive ? (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const half = e.clientX - rect.left < rect.width / 2;
            setRating(i + (half ? 0.5 : 1));
          } : undefined}
          className={cn(interactive && "cursor-pointer")}
        >
          <Star fill={rating - i} size={size} />
        </span>
      ))}
    </div>
  );
});
