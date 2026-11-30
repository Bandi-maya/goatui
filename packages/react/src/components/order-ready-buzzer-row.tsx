"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Buzzers light up when the order is at the window. */
export interface OrderReadyBuzzerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onServe"> {
  servingNow?: string[];
  nextUp?: string;
  onServe?: (buzzer: string) => void;
}

export const OrderReadyBuzzerRow = React.forwardRef<HTMLDivElement, OrderReadyBuzzerRowProps>(
  function OrderReadyBuzzerRow(
    {
      className,
      servingNow = ["12", "14"],
      nextUp = "15",
      onServe,
      ...props
    },
    ref
  ) {
    const [serving, setServing] = React.useState<string[]>(servingNow);

    const serve = (b: string) => {
      setServing((cur) => cur.filter((x) => x !== b));
      onServe?.(b);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Now serving</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {serving.length === 0 && (
            <span className="text-xs text-muted-foreground">Window clear.</span>
          )}
          {serving.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => serve(b)}
              className="rounded-md bg-primary px-3 py-1.5 text-sm font-semibold tabular-nums text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
            >
              #{b}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs tabular-nums text-muted-foreground">
          Next up: #{nextUp}.
        </p>
        <p role="status" aria-live="polite" className="mt-1 text-xs text-muted-foreground">
          {serving.length > 0
            ? "Tap a number when the food changes hands."
            : "Nothing waiting at the window."}
        </p>
      </div>
    );
  }
);

export default OrderReadyBuzzerRow;
