"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeskPreset {
  name: string;
  heightCm: number;
}

const DEFAULT_PRESETS: DeskPreset[] = [
  { name: "Sit", heightCm: 72 },
  { name: "Stand", heightCm: 110 },
  { name: "Perch", heightCm: 95 },
];

/** Standing desk memory presets with a live height readout. */
export interface StandingDeskPresetRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  deskLabel?: string;
  presets?: DeskPreset[];
  defaultHeightCm?: number;
  onChange?: (preset: DeskPreset) => void;
}

export const StandingDeskPresetRow = React.forwardRef<
  HTMLDivElement,
  StandingDeskPresetRowProps
>(function StandingDeskPresetRow(
  {
    className,
    deskLabel = "Study desk",
    presets = DEFAULT_PRESETS,
    defaultHeightCm = 72,
    onChange,
    ...props
  },
  ref
) {
  const [height, setHeight] = React.useState(defaultHeightCm);

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">{deskLabel}</p>
        <p className="text-xl font-bold tabular-nums text-foreground">
          {height}
          <span className="ml-0.5 text-xs font-normal text-muted-foreground">cm</span>
        </p>
      </div>
      <div role="radiogroup" aria-label="Desk height preset" className="mt-2 flex gap-1.5">
        {presets.map((preset) => {
          const active = preset.heightCm === height;
          return (
            <button
              key={preset.name}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${preset.name}, ${preset.heightCm} centimeters`}
              onClick={() => {
                setHeight(preset.heightCm);
                onChange?.(preset);
              }}
              className={cn(
                "flex-1 rounded-md border px-2 py-1.5 text-center transition-colors",
                active
                  ? "border-primary/60 bg-primary/10"
                  : "border-border bg-background hover:border-primary/50"
              )}
            >
              <span className="block text-xs font-medium text-foreground">{preset.name}</span>
              <span className="block text-[10px] tabular-nums text-muted-foreground">
                {preset.heightCm} cm
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default StandingDeskPresetRow;
