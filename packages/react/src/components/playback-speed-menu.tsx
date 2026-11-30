"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface PlaybackSpeedMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Available speeds, e.g. [0.8, 1, 1.25, 1.5, 2]. */
  speeds?: number[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (speed: number) => void;
}

/** Playback speed menu: radio list of playback speeds. */
export const PlaybackSpeedMenu = React.forwardRef<HTMLDivElement, PlaybackSpeedMenuProps>(function PlaybackSpeedMenu(
  { className, speeds = [0.8, 1, 1.25, 1.5, 1.75, 2], value, defaultValue = 1, onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<number>(value, defaultValue, onValueChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Playback speed" className={cn("flex w-full max-w-xs flex-wrap gap-1.5", className)} {...props}>
      {speeds.map((s) => (
        <button
          key={s}
          type="button"
          role="radio"
          aria-checked={active === s}
          onClick={() => setActive(s)}
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-medium tabular-nums transition-colors duration-150 ease-out motion-reduce:transition-none",
            active === s ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground",
            FOCUS_RING
          )}
        >
          {s}x
        </button>
      ))}
    </div>
  );
});
