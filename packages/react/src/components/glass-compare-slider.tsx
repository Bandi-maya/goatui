"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface } from "./glass-surface";

export interface GlassCompareSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Shown on the left, flat. */
  before: React.ReactNode;
  /** Shown on the right, on a glass lens. */
  after: React.ReactNode;
  /** Divider position, 0 to 100. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Accessible name of the slider. */
  label?: string;
  /** Height in px. Default 160. */
  height?: number;
}

/** Before and after compare slider. The right side sits on real glass. A native range input drives it, so keyboard and touch work. */
export function GlassCompareSlider({ before, after, value, defaultValue = 55, onValueChange, label = "Compare", height = 160, className, ...props }: GlassCompareSliderProps) {
  const [pos, setPos] = useControllable(value, defaultValue, onValueChange);
  return (
    <GlassSurface radius={18} className={cn("w-full overflow-hidden", className)} {...props}>
      <div className="relative" style={{ height }}>
        <div className="absolute inset-0 grid place-items-center text-sm font-medium">{after}</div>
        <div className="absolute inset-0 grid place-items-center bg-neutral-900 text-sm font-medium" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{before}</div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: pos + "%" }}>
          <span className="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black/60" />
        </span>
        <input type="range" min={0} max={100} value={pos} aria-label={label} onChange={(e) => setPos(Number(e.target.value))} className="absolute inset-0 size-full cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80" style={{ appearance: "none", background: "transparent" }} />
      </div>
    </GlassSurface>
  );
}
