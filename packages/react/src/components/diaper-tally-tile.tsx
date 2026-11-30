"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface DiaperCounts {
  wet: number;
  dirty: number;
}

export interface DiaperTallyTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  counts?: DiaperCounts;
  defaultCounts?: DiaperCounts;
  onChange?: (counts: DiaperCounts) => void;
}

/** Diaper change quick tally tile: wet/dirty counters with one-tap add. */
export const DiaperTallyTile = React.forwardRef<HTMLDivElement, DiaperTallyTileProps>(function DiaperTallyTile(
  { className, counts, defaultCounts = { wet: 4, dirty: 2 }, onChange, ...props }, ref
) {
  const [value, setValue] = useControllable<DiaperCounts | undefined>(counts, defaultCounts, (v) => v !== undefined && onChange?.(v));
  const current = value ?? defaultCounts;
  const bump = (key: keyof DiaperCounts) => setValue({ ...current, [key]: current[key] + 1 });
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Diapers today</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {(["wet", "dirty"] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            onClick={() => bump(kind)}
            aria-label={`Add ${kind} diaper, now ${current[kind]}`}
            className={cn("rounded-lg bg-muted px-3 py-2.5 text-center transition-colors hover:bg-muted/70", FOCUS_RING)}
          >
            <span className="block text-xl font-semibold tabular-nums text-foreground">{current[kind]}</span>
            <span className="block text-[10px] capitalize text-muted-foreground">{kind} &middot; tap to add</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs tabular-nums text-muted-foreground">{current.wet + current.dirty} total changes</p>
    </div>
  );
});
