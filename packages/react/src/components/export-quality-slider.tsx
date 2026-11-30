"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExportQualitySliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSelect"> {
  /** 1-100. */
  quality?: number;
  onQualityChange?: (quality: number) => void;
  /** Estimated output size, e.g. "1.2 MB". */
  estimatedSize?: string;
  /** Format label, e.g. "JPG". */
  format?: string;
}

/** Export quality slider: output quality with the estimated file size. */
export const ExportQualitySlider = React.forwardRef<HTMLDivElement, ExportQualitySliderProps>(function ExportQualitySlider(
  { className, quality = 85, onQualityChange, estimatedSize, format, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={undefined} className="text-xs font-medium text-foreground">
          Quality <span className="tabular-nums text-muted-foreground">{quality}%</span>
          {format && <span className="ml-1.5 rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">{format}</span>}
        </label>
        {estimatedSize && <p className="text-xs tabular-nums text-muted-foreground">~{estimatedSize}</p>}
      </div>
      <input
        type="range"
        aria-label="Export quality"
        min={1}
        max={100}
        value={quality}
        onChange={(e) => onQualityChange?.(Number(e.target.value))}
        className="mt-1.5 h-1 w-full cursor-pointer accent-primary"
      />
      <div aria-hidden="true" className="mt-0.5 flex justify-between text-[10px] text-muted-foreground">
        <span>Smaller file</span>
        <span>Best quality</span>
      </div>
    </div>
  );
});
