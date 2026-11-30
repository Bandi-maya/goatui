"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface BrushSizePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Sizes in px, smallest first. */
  sizes?: readonly number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (size: number) => void;
}

/** Brush size radio group. Each option draws a dot at its real size, capped at 28px so large brushes still fit. */
const BrushSizePicker = React.forwardRef<HTMLDivElement, BrushSizePickerProps>(({ sizes = [2, 4, 8, 16, 32], value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? sizes[0]);
  const v = value ?? inner;
  const onKeyDown = useRovingKeys({ select: true });
  const hasSel = sizes.includes(v);
  return (
    <div ref={ref} role="radiogroup" aria-label="Brush size" onKeyDown={onKeyDown} className={cn("inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1", className)} {...props}>
      {sizes.map((s, i) => {
        const on = s === v;
        return (
          <button key={s} type="button" role="radio" aria-checked={on} aria-label={`${s} pixels`} data-roving tabIndex={on || (!hasSel && i === 0) ? 0 : -1} onClick={() => { if (value === undefined) setInner(s); onValueChange?.(s); }}
            className={cn("flex size-9 cursor-pointer items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary/15 ring-2 ring-primary" : "hover:bg-muted")}>
            <span aria-hidden className="rounded-full bg-foreground" style={{ width: Math.min(s, 28), height: Math.min(s, 28) }} />
          </button>
        );
      })}
      <span className="px-2 text-xs tabular-nums text-muted-foreground">{v}px</span>
    </div>
  );
});
BrushSizePicker.displayName = "BrushSizePicker";

export { BrushSizePicker };
