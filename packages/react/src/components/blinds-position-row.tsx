"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const PRESETS = [
  { name: "Open", position: 100 },
  { name: "Half", position: 50 },
  { name: "Closed", position: 0 },
] as const;

const SLATS = 7;

/** Motorized blinds drawn as slats that fill with position, with open / half / closed presets. */
export interface BlindsPositionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  blindLabel?: string;
  defaultPosition?: number;
  onChange?: (position: number) => void;
}

export const BlindsPositionRow = React.forwardRef<HTMLDivElement, BlindsPositionRowProps>(
  function BlindsPositionRow(
    {
      className,
      blindLabel = "Balcony blinds",
      defaultPosition = 50,
      onChange,
      ...props
    },
    ref
  ) {
    const [position, setPosition] = React.useState(defaultPosition);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-20 w-14 shrink-0 flex-col justify-between rounded-sm border border-border bg-background p-1"
          >
            {Array.from({ length: SLATS }, (_, i) => {
              const covered = ((i + 1) / SLATS) * 100 <= position + 0.01;
              return (
                <span
                  key={i}
                  className={cn(
                    "block h-1 rounded-full transition-colors",
                    covered ? "bg-primary" : "bg-border"
                  )}
                />
              );
            })}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{blindLabel}</p>
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
              {position}% open
            </p>
            <div
              role="radiogroup"
              aria-label="Blind position preset"
              className="mt-2 flex gap-1.5"
            >
              {PRESETS.map((preset) => {
                const active = preset.position === position;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setPosition(preset.position);
                      onChange?.(preset.position);
                    }}
                    className={cn(
                      "rounded-md border bg-transparent px-2.5 py-1 text-xs font-medium transition-colors",
                      active
                        ? "border-primary/60 bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    )}
                  >
                    {preset.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

export default BlindsPositionRow;
