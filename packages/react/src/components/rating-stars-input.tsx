"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { DiStar } from "./data-inputs-shared";

export interface RatingStarsInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onChange?: (rating: number) => void;
  max?: number;
  clearable?: boolean;
  label?: string;
}

const RatingStarsInput = React.forwardRef<HTMLDivElement, RatingStarsInputProps>(
  ({ className, value, defaultValue = 0, onChange, max = 5, clearable = true, label = "Your rating", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState(defaultValue);
    const [hover, setHover] = React.useState(0);
    const rating = value ?? inner;
    const shown = hover || rating;

    const pick = (n: number) => {
      const next = clearable && rating === n ? 0 : n;
      if (value === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div ref={ref} className={cn("w-full max-w-full", className)} {...props}>
        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
        <div className="flex items-center gap-0.5" role="radiogroup" aria-label={label} onMouseLeave={() => setHover(0)}>
          {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
            <motion.button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              whileTap={reduceMotion ? undefined : { scale: 0.85 }}
              onMouseEnter={() => setHover(n)}
              onFocus={() => setHover(n)}
              onBlur={() => setHover(0)}
              onClick={() => pick(n)}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-muted"
            >
              <DiStar size={22} filled={n <= shown} className={n <= shown ? "text-primary" : "text-muted-foreground/40"} />
            </motion.button>
          ))}
          {clearable && rating > 0 && (
            <button
              type="button"
              onClick={() => pick(rating)}
              className="ml-1 text-[11px] font-semibold text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    );
  }
);
RatingStarsInput.displayName = "RatingStarsInput";

export { RatingStarsInput };
