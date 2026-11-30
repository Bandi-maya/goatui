"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PatternSizePickerRowProps extends Base {
  sizes: string[];
  value: string;
  onValueChange: (size: string) => void;
}

/** Pattern size picker. A radio group with arrow-key movement. */
export const PatternSizePickerRow = React.forwardRef<HTMLDivElement, PatternSizePickerRowProps>(({ sizes, value, onValueChange, className, label, ...props }, ref) => {
  const move = (i: number, d: number) => { const n = sizes[(i + d + sizes.length) % sizes.length]; if (n !== undefined) onValueChange(n); };
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Pattern size"} className={cn("flex w-full max-w-lg flex-wrap gap-2", className)} {...props}>
      {sizes.map((s, i) => {
        const on = s === value;
        return (
          <button key={s} type="button" role="radio" aria-checked={on} tabIndex={on || (!sizes.includes(value) && i === 0) ? 0 : -1} onClick={() => onValueChange(s)}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(i, 1); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(i, -1); } }}
            className={cn("box-border h-10 min-w-[3rem] appearance-none rounded-full border bg-card px-4 text-sm font-semibold text-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/10" : "border-border hover:bg-muted")}>{on ? "\u2713 " : ""}{s}</button>
        );
      })}
    </div>
  );
});
PatternSizePickerRow.displayName = "PatternSizePickerRow";
