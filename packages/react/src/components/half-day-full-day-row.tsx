"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HalfDayFullDayRowProps extends Base {
  value: "half" | "full";
  /** Half day price text. */
  halfPrice: string;
  /** Full day price text. */
  fullPrice: string;
  onValueChange?: (value: "half" | "full") => void;
}

/** Half day or full day choice. Radio buttons with a price each. */
export const HalfDayFullDayRow = React.forwardRef<HTMLDivElement, HalfDayFullDayRowProps>(({ value, halfPrice, fullPrice, onValueChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Hire length"} className={cn("box-border flex w-full max-w-md gap-2", className)} {...props}>
      {([["half", "Half day", halfPrice], ["full", "Full day", fullPrice]] as const).map(([k, name, price]) => <button key={k} type="button" role="radio" aria-checked={value === k} onClick={() => onValueChange?.(k)} className={cn("box-border w-0 min-w-0 flex-1 appearance-none rounded-xl border p-3 text-left text-foreground active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === k ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}><span className="block text-sm font-semibold">{name}</span><span className="block text-xs tabular-nums text-muted-foreground">{price}</span></button>)}
    </div>
  );
});
HalfDayFullDayRow.displayName = "HalfDayFullDayRow";
