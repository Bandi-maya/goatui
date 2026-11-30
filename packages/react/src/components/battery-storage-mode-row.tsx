"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const MODES = [
  { id: "daily", name: "Daily driving", note: "charge to 80%" },
  { id: "storage", name: "Parked 2+ weeks", note: "hold at 60%" },
  { id: "trip", name: "Road trip", note: "charge to 100%" },
] as const;

type ModeId = (typeof MODES)[number]["id"];

/** How full to keep the battery for what comes next. */
export interface BatteryStorageModeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  defaultMode?: ModeId;
  onChange?: (mode: ModeId) => void;
}

export const BatteryStorageModeRow = React.forwardRef<
  HTMLDivElement,
  BatteryStorageModeRowProps
>(function BatteryStorageModeRow(
  { className, defaultMode = "daily", onChange, ...props },
  ref
) {
  const [mode, setMode] = React.useState<ModeId>(defaultMode);
  const current = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <p className="text-sm font-medium text-foreground">Battery care mode</p>
      <div role="radiogroup" aria-label="Battery care mode" className="mt-3 space-y-1.5">
        {MODES.map((m) => {
          const active = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setMode(m.id);
                onChange?.(m.id);
              }}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left transition-colors",
                active
                  ? "border-primary/60 bg-primary/10"
                  : "border-border bg-transparent hover:border-primary/50"
              )}
            >
              <span className="text-xs font-medium text-foreground">{m.name}</span>
              <span
                className={cn(
                  "text-xs",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                {m.note}
              </span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-2 text-xs text-muted-foreground">
        {current.name}: the car will {current.note}.
      </p>
    </div>
  );
});

export default BatteryStorageModeRow;
