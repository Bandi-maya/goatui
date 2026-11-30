"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserLightnessRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Current hair level. */
  level: number;
  /** Target hair level. */
  target: number;
  /** Highest level on the scale. Defaults to 10. */
  top?: number;
}


/** A hair lightness row. A step for each level up to the top, solid up to the current level and a tall mark on the target step, and a line in words (Lightness level 5, target 8). Levels are props from the desk, nothing is advised. */
const HairdresserLightnessRow = React.forwardRef<HTMLDivElement, HairdresserLightnessRowProps>(({ level, target, top = 10, className, ...props }, ref) => {
  const rel = level === target ? "at target" : level > target ? "above target" : "below target";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex items-end gap-1">{Array.from({ length: top }, (_, i) => (<li key={i} className={cn("flex-1 rounded-md border-2 border-foreground", i + 1 <= level ? "bg-foreground" : "bg-card", i + 1 === target ? "h-9 border-4" : "h-6")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Lightness level ${level}, target ${target}, ${rel}`}</p>
    </div>
  );
});
HairdresserLightnessRow.displayName = "HairdresserLightnessRow";

export { HairdresserLightnessRow };
