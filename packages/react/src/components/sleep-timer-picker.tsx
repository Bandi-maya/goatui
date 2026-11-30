"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";
import { ClockIcon } from "../lib/date-shared";

export interface SleepTimerPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Minute presets, e.g. [5, 10, 15, 30, 45, 60]. */
  options?: number[];
  /** Selected minutes, "episode" for end of episode, or "off". */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/** Sleep timer picker: stop playback after N minutes or at the end of the episode. */
export const SleepTimerPicker = React.forwardRef<HTMLDivElement, SleepTimerPickerProps>(function SleepTimerPicker(
  { className, options = [5, 10, 15, 30, 45, 60], value, defaultValue = "off", onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<string>(value, defaultValue, onValueChange);
  const chip = (selected: boolean) =>
    cn(
      "rounded-full border px-3 py-1.5 text-xs font-medium tabular-nums transition-colors duration-150 ease-out motion-reduce:transition-none",
      selected ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground",
      FOCUS_RING
    );
  return (
    <div ref={ref} className={cn("w-full max-w-xs", className)} {...props}>
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <ClockIcon className="size-3.5" /> Sleep timer
      </p>
      <div role="radiogroup" aria-label="Sleep timer" className="mt-2 flex flex-wrap gap-1.5">
        {options.map((m) => (
          <button key={m} type="button" role="radio" aria-checked={active === String(m)} onClick={() => setActive(String(m))} className={chip(active === String(m))}>
            {m} min
          </button>
        ))}
        <button type="button" role="radio" aria-checked={active === "episode"} onClick={() => setActive("episode")} className={chip(active === "episode")}>
          End of episode
        </button>
        <button type="button" role="radio" aria-checked={active === "off"} onClick={() => setActive("off")} className={chip(active === "off")}>
          Off
        </button>
      </div>
    </div>
  );
});
