"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReflectionRatingSliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> {
  label: string;
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  lowLabel?: string;
  highLabel?: string;
}

/** A rating slider for a reflection question. The value is large and written next to the label, both ends are named, and every step has a tick. Built on a native range input, so keyboard and touch work as usual. */
const ReflectionRatingSlider = React.forwardRef<HTMLInputElement, ReflectionRatingSliderProps>(({ label, min = 0, max = 10, value, defaultValue, onValueChange, lowLabel = "Not at all", highLabel = "Completely", className, id, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? Math.round((min + max) / 2)), cur = value ?? inner, uid = React.useId(), fid = id ?? uid;
  return (
    <div className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)}>
      <div className="flex items-baseline justify-between gap-2"><label htmlFor={fid} className="text-sm font-semibold text-foreground">{label}</label><output htmlFor={fid} className="shrink-0 whitespace-nowrap text-2xl font-semibold tabular-nums text-foreground">{cur}<span className="text-sm font-normal text-muted-foreground"> / {max}</span></output></div>
      <input ref={ref} id={fid} type="range" min={min} max={max} step={1} value={cur} onChange={(e) => { setInner(Number(e.target.value)); onValueChange?.(Number(e.target.value)); }} className="mt-3 h-6 w-full cursor-pointer accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" {...props} />
      <div aria-hidden className="mt-0.5 flex justify-between px-2">{Array.from({ length: max - min + 1 }, (_, k) => <span key={k} className="h-1.5 w-0.5 bg-foreground" />)}</div>
      <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>{lowLabel}</span><span>{highLabel}</span></div>
    </div>
  );
});
ReflectionRatingSlider.displayName = "ReflectionRatingSlider";

export { ReflectionRatingSlider };
