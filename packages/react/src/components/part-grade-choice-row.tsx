"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PartGradeChoiceRowProps extends Base {
  value: "original" | "compatible";
  /** Price text for the original part. */
  originalPrice: string;
  /** Price text for the compatible part. */
  compatiblePrice: string;
  onValueChange?: (value: "original" | "compatible") => void;
}

/** Part grade choice. Radio buttons for Original part or Compatible part, each with its price. */
export const PartGradeChoiceRow = React.forwardRef<HTMLDivElement, PartGradeChoiceRowProps>(({ value, originalPrice, compatiblePrice, onValueChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Part type"} className={cn("box-border flex w-full max-w-md gap-2", className)} {...props}>
      {([["original", "Original part", originalPrice], ["compatible", "Compatible part", compatiblePrice]] as const).map(([k, name, price]) => <button key={k} type="button" role="radio" aria-checked={value === k} onClick={() => onValueChange?.(k)} className={cn("box-border w-0 min-w-0 flex-1 appearance-none rounded-xl border p-3 text-left text-foreground active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === k ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}><span className="block text-sm font-semibold">{name}</span><span className="block text-xs tabular-nums text-muted-foreground">{price}</span></button>)}
    </div>
  );
});
PartGradeChoiceRow.displayName = "PartGradeChoiceRow";
