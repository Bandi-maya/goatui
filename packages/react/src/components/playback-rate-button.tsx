"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { useControllable } from "../lib/use-controllable";

export interface PlaybackRateButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "value" | "defaultValue"> {
  rates?: readonly number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (rate: number) => void;
}

/** One button that cycles through playback speeds. The label always shows the current speed, like 1.5x. */
const PlaybackRateButton = React.forwardRef<HTMLButtonElement, PlaybackRateButtonProps>(({ rates = [0.75, 1, 1.25, 1.5, 2], value, defaultValue = 1, onValueChange, className, ...props }, ref) => {
  const [r, setR] = useControllable<number>(value, defaultValue, onValueChange);
  const next = rates[(rates.indexOf(r) + 1) % rates.length];
  return <button ref={ref} type="button" aria-label={`Playback speed ${r}x, change to ${next}x`} onClick={() => setR(next)} className={cn("h-10 min-w-14 rounded-md border border-border bg-card px-3 text-sm font-medium tabular-nums text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props}>{r}x</button>;
});
PlaybackRateButton.displayName = "PlaybackRateButton";

export { PlaybackRateButton };
