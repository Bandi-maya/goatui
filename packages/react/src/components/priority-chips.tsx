"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export type Priority = "urgent" | "high" | "medium" | "low";

export interface PriorityChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled selected priority, or null for none. */
  value?: Priority | null;
  defaultValue?: Priority | null;
  onValueChange?: (value: Priority | null) => void;
}

const ORDER: Priority[] = ["urgent", "high", "medium", "low"];
const BARS: Record<Priority, number> = { urgent: 4, high: 3, medium: 2, low: 1 };

/** A single-select priority set. Each chip carries a four-bar meter that fills to its level; pressing the selected chip clears it. */
const PriorityChips = React.forwardRef<HTMLDivElement, PriorityChipsProps>(({ value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<Priority | null>(value, defaultValue, onValueChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Priority" className={cn("flex max-w-full flex-wrap gap-2", className)} {...props}>
      {ORDER.map((p) => (
        <button key={p} type="button" role="radio" aria-checked={v === p} onClick={() => setV(v === p ? null : p)} className={cn("inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium capitalize transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", v === p ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>
          <span aria-hidden className="flex items-end gap-0.5">{[1, 2, 3, 4].map((n) => <i key={n} className={cn("w-0.5 rounded-full", n <= BARS[p] ? "bg-current" : "bg-current opacity-25")} style={{ height: 4 + n * 3 }} />)}</span>{p}
        </button>
      ))}
    </div>
  );
});
PriorityChips.displayName = "PriorityChips";

export { PriorityChips };
