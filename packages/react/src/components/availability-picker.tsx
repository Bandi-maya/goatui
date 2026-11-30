"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type AvailabilityValue = Record<string, string[]>;
export interface AvailabilityPickerProps {
  days: readonly string[];
  slots: readonly string[];
  value?: AvailabilityValue;
  defaultValue?: AvailabilityValue;
  onChange?: (value: AvailabilityValue) => void;
  className?: string;
}

/** Weekly availability. Each day and slot is a toggle button; "All" per day switches the whole row. */
function AvailabilityPicker({ days, slots, value, defaultValue, onChange, className }: AvailabilityPickerProps) {
  const [inner, setInner] = React.useState<AvailabilityValue>(defaultValue ?? {});
  const cur = value ?? inner;
  const set = (d: string, next: string[]) => { const v = { ...cur, [d]: next }; if (value === undefined) setInner(v); onChange?.(v); };
  const toggle = (d: string, s: string) => { const have = cur[d] ?? []; set(d, have.includes(s) ? have.filter((x) => x !== s) : [...have, s]); };
  return (
    <div role="group" aria-label="Weekly availability" className={cn("w-full max-w-lg rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      {days.map((d) => {
        const have = cur[d] ?? [];
        const all = have.length === slots.length;
        return (
          <div key={d} role="group" aria-label={d} className="flex flex-wrap items-center gap-2 border-b border-border py-2 last:border-0">
            <span className="w-12 text-sm font-medium text-foreground">{d}</span>
            {slots.map((s) => (
              <button key={s} type="button" aria-pressed={have.includes(s)} aria-label={`${d} ${s}`} onClick={() => toggle(d, s)}
                className={cn("min-h-11 rounded-lg border px-3 text-sm transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", have.includes(s) ? "border-primary bg-primary text-primary-foreground" : "border-border bg-muted text-muted-foreground hover:bg-accent")}>
                {s}{have.includes(s) ? ", free" : ""}
              </button>
            ))}
            <button type="button" onClick={() => set(d, all ? [] : [...slots])} aria-label={`${all ? "Clear" : "Select all"} ${d}`} className="min-h-11 rounded-lg px-2 text-xs text-muted-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{all ? "Clear" : "All"}</button>
          </div>
        );
      })}
    </div>
  );
}

export { AvailabilityPicker };
