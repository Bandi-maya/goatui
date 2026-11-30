"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface PatternSizeScalerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  sizes?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (size: string) => void;
  /** Base measurement that rescales, e.g. cast-on stitches. */
  baseLabel?: string;
  baseAmount?: number;
}

const DEMO_SIZES = ["XS", "S", "M", "L", "XL"];
const SCALE: Record<string, number> = { XS: 0.85, S: 0.92, M: 1, L: 1.1, XL: 1.22 };

/** Pattern size scaler row: size chips with rescaled base measurement. */
export const PatternSizeScaler = React.forwardRef<HTMLDivElement, PatternSizeScalerProps>(function PatternSizeScaler(
  { className, sizes = DEMO_SIZES, value, defaultValue = "M", onChange, baseLabel = "cast on", baseAmount = 96, ...props }, ref
) {
  const [selected, setSelected] = useControllable<string | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  const factor = SCALE[selected ?? defaultValue] ?? 1;
  const scaled = Math.round(baseAmount * factor);
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex w-full flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Pattern size">
        {sizes.map((s) => {
          const active = s === selected;
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSelected(s)}
              className={cn(
                "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
                active ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-foreground hover:bg-muted",
                FOCUS_RING
              )}
            >
              {s}
            </button>
          );
        })}
        <span className="ml-auto break-words text-xs tabular-nums text-muted-foreground">
          {baseLabel} <span className="font-semibold text-foreground">{scaled}</span> at {selected}
        </span>
      </div>
    </div>
  );
});
