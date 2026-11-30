"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { StarsDisplay } from "./review-stars";

export interface HalfStarInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled score from 0 to 5 in steps of 0.5. 0 means nothing chosen. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  disabled?: boolean;
  /** Accessible name. */
  label?: string;
}

/** A star rating input with half steps. Press the left half of a star for .5 and the right half for a full star. Arrow keys move by half a star, Home clears to the first half, End sets 5. */
const HalfStarInput = React.forwardRef<HTMLDivElement, HalfStarInputProps>(({ value, defaultValue = 0, onValueChange, disabled, label = "Rating", className, ...props }, ref) => {
  const [v, setV] = useControllable<number>(value, defaultValue, onValueChange);
  const [hover, setHover] = React.useState<number | null>(null);
  const box = React.useRef<HTMLSpanElement>(null);
  const at = (clientX: number) => { const r = box.current!.getBoundingClientRect(); const x = Math.min(Math.max((clientX - r.left) / r.width, 0), 1); return Math.max(Math.ceil(x * 10) / 2, 0.5); };
  const key = (e: React.KeyboardEvent) => {
    if (disabled) return;
    const m: Record<string, number> = { ArrowRight: Math.min(v + 0.5, 5), ArrowUp: Math.min(v + 0.5, 5), ArrowLeft: Math.max(v - 0.5, 0.5), ArrowDown: Math.max(v - 0.5, 0.5), Home: 0.5, End: 5 };
    if (e.key in m) { e.preventDefault(); setV(m[e.key]); }
  };
  const shown = hover ?? v;
  return (
    <div ref={ref} className={cn("inline-flex max-w-full items-center gap-3", className)} {...props}>
      <span ref={box} role="slider" aria-label={label} aria-valuemin={0.5} aria-valuemax={5} aria-valuenow={v || undefined} aria-valuetext={v ? v + " out of 5 stars" : "No rating"} aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : 0} onKeyDown={key}
        onPointerMove={(e) => { if (!disabled && e.pointerType === "mouse") setHover(at(e.clientX)); }} onPointerLeave={() => setHover(null)} onClick={(e) => { if (!disabled) setV(at(e.clientX)); }}
        className={cn("inline-flex min-h-11 cursor-pointer touch-manipulation items-center rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", disabled && "pointer-events-none opacity-50")}>
        <StarsDisplay value={shown} size="h-8 w-8" />
      </span>
      <span aria-hidden className="w-8 text-sm font-medium tabular-nums text-foreground">{shown ? shown.toFixed(1) : ""}</span>
    </div>
  );
});
HalfStarInput.displayName = "HalfStarInput";
export { HalfStarInput };
