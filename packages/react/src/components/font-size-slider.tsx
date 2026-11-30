"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FontSizeSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  previewText?: string;
  onChange?: (px: number) => void;
}

const FontSizeSlider = React.forwardRef<HTMLDivElement, FontSizeSliderProps>(
  ({ value, defaultValue = 15, min = 12, max = 20, previewText = "The quick brown fox jumps over the lazy dog.", onChange, className, ...props }, ref) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const px = value ?? internal;

    const set = (next: number) => {
      const clamped = Math.min(max, Math.max(min, next));
      setInternal(clamped);
      onChange?.(clamped);
    };

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-semibold tracking-tight">Text size</p>
          <p className="text-xs font-medium tabular-nums text-muted-foreground">{px}px</p>
        </div>
        <p className="mt-3 min-h-[3rem] rounded-xl bg-muted/40 px-3 py-2 leading-snug" style={{ fontSize: px }} aria-live="polite">
          {previewText}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <span className="text-xs text-muted-foreground" aria-hidden>A</span>
          <input
            type="range"
            aria-label="Text size in pixels"
            min={min}
            max={max}
            step={1}
            value={px}
            onChange={(e) => set(Number(e.target.value))}
            className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-primary"
          />
          <span className="text-base text-muted-foreground" aria-hidden>A</span>
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
          <button type="button" onClick={() => set(13)} className="hover:text-foreground">Small</button>
          <button type="button" onClick={() => set(15)} className="hover:text-foreground">Default</button>
          <button type="button" onClick={() => set(18)} className="hover:text-foreground">Large</button>
        </div>
      </div>
    );
  }
);
FontSizeSlider.displayName = "FontSizeSlider";

export { FontSizeSlider };
