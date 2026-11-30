"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/iot-utils";

export interface LightDimmerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  name: string;
  /** Brightness 0 to 100. Zero means off. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

/** A light with a brightness slider. A native range input gives keyboard and screen reader support. */
const LightDimmerCard = React.forwardRef<HTMLDivElement, LightDimmerCardProps>(({ name, value, defaultValue = 60, onValueChange, className, ...props }, ref) => {
  const [level, setLevel] = useControllable(value, defaultValue, onValueChange);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[300px]", className)} {...props}>
      <div className="flex items-center justify-between">
        <strong className="text-sm">{name}</strong>
        <output className="text-sm tabular-nums text-muted-foreground">{level === 0 ? "Off" : `${level}%`}</output>
      </div>
      <input type="range" min={0} max={100} step={5} value={level} aria-label={`${name} brightness`} onChange={(e) => setLevel(Number(e.target.value))} className={cn("mt-3 h-11 w-full cursor-pointer accent-primary", focusRing)} />
    </div>
  );
});
LightDimmerCard.displayName = "LightDimmerCard";

export { LightDimmerCard };
