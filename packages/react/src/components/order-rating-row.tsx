"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface OrderRatingRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Rating 0 to 5. 0 means not rated. */
  value: number;
  onValueChange: (value: number) => void;
  prompt?: string;
  /** Label per star, 1 to 5. */
  labels?: [string, string, string, string, string];
  /** Shown once rated. */
  thanks?: string;
}

/** Five star rating row for a finished order. Arrow keys change the value. */
export const OrderRatingRow = React.forwardRef<HTMLDivElement, OrderRatingRowProps>(({ value, onValueChange, prompt = "How was your order?", labels = ["Poor", "Fair", "Good", "Very good", "Excellent"], thanks = "Thanks for rating", className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const [hover, setHover] = React.useState(0);
  const shown = hover || value;
  const onKey = (e: React.KeyboardEvent, n: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = Math.min(5, Math.max(1, n + d));
    onValueChange(next); refs.current[next - 1]?.focus();
  };
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-sm gap-1.5", className)} {...props}>
      <span className="text-sm font-semibold text-foreground">{prompt}</span>
      <div role="radiogroup" aria-label={label ?? "Rating"} className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} ref={(el) => { refs.current[n - 1] = el; }} type="button" role="radio" aria-checked={value === n} aria-label={`${n} star${n > 1 ? "s" : ""}, ${labels[n - 1]}`} tabIndex={value === n || (value === 0 && n === 1) ? 0 : -1} onClick={() => onValueChange(n)} onKeyDown={(e) => onKey(e, n)} onMouseEnter={() => setHover(n)} className="h-9 w-9 appearance-none rounded-md border-0 bg-transparent p-0 transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">
            <svg aria-hidden viewBox="0 0 24 24" className={cn("mx-auto h-7 w-7", n <= shown ? "fill-warning text-warning" : "fill-none text-muted-foreground")} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" /></svg>
          </button>
        ))}
      </div>
      <span role="status" className="min-h-4 text-xs text-muted-foreground">{value > 0 ? `${thanks}: ${labels[value - 1]}` : shown > 0 ? labels[shown - 1] : ""}</span>
    </div>
  );
});
OrderRatingRow.displayName = "OrderRatingRow";
