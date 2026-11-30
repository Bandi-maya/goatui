"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type JerseySize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export interface JerseyOrderSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  item?: string;
  price?: number;
  sizes?: JerseySize[];
  soldOut?: JerseySize[];
  defaultSize?: JerseySize;
  onSizeChange?: (size: JerseySize) => void;
}

const ALL: JerseySize[] = ["XS", "S", "M", "L", "XL", "XXL"];

/** Jersey order size row: club kit item with a size picker, sold-out sizes disabled. */
export const JerseyOrderSizeRow = React.forwardRef<HTMLDivElement, JerseyOrderSizeRowProps>(function JerseyOrderSizeRow(
  { className, item = "Club summer jersey", price = 3200, sizes = ALL, soldOut = ["XS"], defaultSize = "M", onSizeChange, ...props }, ref
) {
  const [size, setSize] = React.useState(defaultSize);
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{item}</p>
        <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price.toLocaleString("en-IN")}</p>
      </div>
      <div role="radiogroup" aria-label={`${item} size`} className="mt-1.5 flex flex-wrap gap-1">
        {sizes.map((s) => {
          const out = soldOut.includes(s);
          const on = s === size;
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={out}
              onClick={() => { setSize(s); onSizeChange?.(s); }}
              className={cn(
                "w-10 rounded-md border py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
                out ? "cursor-not-allowed border-border bg-muted text-muted-foreground line-through" : on ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-foreground",
                FOCUS_RING
              )}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );
});
