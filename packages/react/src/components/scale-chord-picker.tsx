"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface ScaleChordPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (option: string) => void;
  /** Grouping label. */
  kind?: "scale" | "chord";
}

const DEMO = ["C major", "G major", "D major", "A minor", "Pentatonic", "Blues"];

/** Scale or chord chip picker: single-select radiogroup of practice targets. */
export const ScaleChordPicker = React.forwardRef<HTMLDivElement, ScaleChordPickerProps>(function ScaleChordPicker(
  { className, options = DEMO, value, defaultValue = "C major", onChange, kind = "scale", ...props }, ref
) {
  const [selected, setSelected] = useControllable<string | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  return (
    <div ref={ref} role="radiogroup" aria-label={`${kind} picker`} className={cn("flex w-full flex-wrap gap-1.5", className)} {...props}>
      {options.map((opt) => {
        const active = opt === selected;
        return (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setSelected(opt)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition-colors duration-150 ease-out motion-reduce:transition-none",
              active ? "border-primary bg-primary/10 font-medium text-primary" : "border-border bg-background text-foreground hover:bg-muted",
              FOCUS_RING
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
});
