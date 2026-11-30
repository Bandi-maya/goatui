"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AromaIntensitySliderRowProps extends Base {
  aroma: string;
  /** 0 to 5. */
  value: number;
  onValueChange: (value: number) => void;
}

const WORDS = ["None", "Faint", "Light", "Medium", "Strong", "Intense"];

/** Slider for how strong one aroma is, 0 to 5. The level is written out next to the slider. */
export const AromaIntensitySliderRow = React.forwardRef<HTMLDivElement, AromaIntensitySliderRowProps>(({ aroma, value, onValueChange, className, label, ...props }, ref) => {
  const v = Math.min(5, Math.max(0, Math.round(value)));
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="w-20 shrink-0 truncate text-sm font-semibold text-foreground">{aroma}</span>
      <input type="range" min={0} max={5} step={1} value={v} onChange={(e) => onValueChange(Number(e.target.value))} aria-label={label ?? `${aroma} intensity`} aria-valuetext={WORDS[v]} className="m-0 h-6 w-0 min-w-0 flex-1 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <span className="w-14 shrink-0 text-right text-xs font-medium tabular-nums text-muted-foreground">{WORDS[v]}</span>
    </div>
  );
});
AromaIntensitySliderRow.displayName = "AromaIntensitySliderRow";
