"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type CompareMode = "none" | "previous-period" | "previous-year";

export interface DateCompareToggleProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  /** Current range text, for example "Nov 1 to Nov 28". */
  range: string;
  /** Comparison range text shown when comparing. */
  compareRange?: string;
  value: CompareMode;
  onValueChange: (next: CompareMode) => void;
}

const MODES: { id: CompareMode; text: string }[] = [{ id: "none", text: "No compare" }, { id: "previous-period", text: "Previous period" }, { id: "previous-year", text: "Previous year" }];

/** Date range summary with a compare-mode segmented control. */
export const DateCompareToggle = React.forwardRef<HTMLDivElement, DateCompareToggleProps>(({ range, compareRange, value, onValueChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-baseline justify-between gap-3"><span className="text-sm font-semibold tabular-nums text-foreground">{range}</span>{value !== "none" && compareRange && <span className="text-xs tabular-nums text-muted-foreground">vs {compareRange}</span>}</div>
    <div role="radiogroup" aria-label={label ?? "Compare to"} className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
      {MODES.map((m) => <button key={m.id} type="button" role="radio" aria-checked={value === m.id} onClick={() => onValueChange(m.id)} className={cn("h-7 appearance-none rounded-md border-0 px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === m.id ? "bg-card text-foreground shadow-sm" : "bg-transparent text-muted-foreground hover:text-foreground")}>{m.text}</button>)}
    </div>
  </div>
));
DateCompareToggle.displayName = "DateCompareToggle";
