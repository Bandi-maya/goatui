"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable, PlusIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface MetronomeTempoRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onChange?: (bpm: number) => void;
  min?: number;
  max?: number;
  /** Time signature label. */
  meter?: string;
}

/** Metronome tempo dial row: BPM steppers, slider and meter. */
export const MetronomeTempoRow = React.forwardRef<HTMLDivElement, MetronomeTempoRowProps>(function MetronomeTempoRow(
  { className, value, defaultValue = 96, onChange, min = 40, max = 208, meter = "4/4", ...props }, ref
) {
  const [bpmRaw, setBpm] = useControllable<number | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  const bpm = Math.max(min, Math.min(max, bpmRaw ?? defaultValue));
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="shrink-0 rounded-md bg-muted px-2 py-1 text-xs font-semibold tabular-nums text-foreground">{meter}</span>
      <button type="button" aria-label="Slow down" onClick={() => setBpm(Math.max(min, bpm - 1))} className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-lg leading-none text-foreground", FOCUS_RING)}>-</button>
      <div className="min-w-0 flex-1">
        <input
          type="range"
          aria-label="Tempo in BPM"
          min={min}
          max={max}
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          className="w-full accent-[hsl(var(--goat-primary))]"
        />
      </div>
      <button type="button" aria-label="Speed up" onClick={() => setBpm(Math.min(max, bpm + 1))} className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground", FOCUS_RING)}>
        <PlusIcon size={13} />
      </button>
      <span className="w-16 shrink-0 text-right text-sm font-semibold tabular-nums text-foreground">{bpm} BPM</span>
    </div>
  );
});
