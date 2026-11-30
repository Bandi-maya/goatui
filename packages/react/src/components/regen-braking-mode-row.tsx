"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const MODES = [
  { id: "low", name: "Low", note: "Coasts like a petrol car" },
  { id: "standard", name: "Standard", note: "Everyday balance" },
  { id: "one-pedal", name: "One-pedal", note: "Stops without the brake" },
] as const;

type ModeId = (typeof MODES)[number]["id"];

/** Regenerative braking strength picker. */
export interface RegenBrakingModeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  defaultMode?: ModeId;
  onChange?: (mode: ModeId) => void;
}

export const RegenBrakingModeRow = React.forwardRef<HTMLDivElement, RegenBrakingModeRowProps>(
  function RegenBrakingModeRow(
    { className, defaultMode = "standard", onChange, ...props },
    ref
  ) {
    const [mode, setMode] = React.useState<ModeId>(defaultMode);
    const current = MODES.find((m) => m.id === mode) ?? MODES[1];

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Regenerative braking</p>
        <div role="radiogroup" aria-label="Regen braking strength" className="mt-3 flex gap-1.5">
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
                  "flex-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-primary/60 bg-primary/10 text-primary"
                    : "border-border bg-transparent text-muted-foreground hover:border-primary/50"
                )}
              >
                {m.name}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current.name}: {current.note}.
        </p>
      </div>
    );
  }
);

export default RegenBrakingModeRow;
