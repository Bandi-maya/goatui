"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pick your pillow before you arrive; housekeeping sets it up. */
export interface PillowMenuRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  defaultPillow?: string;
  onChange?: (pillow: string) => void;
}

const PILLOWS = [
  { id: "soft", name: "Soft", note: "sinks in, down-alternative" },
  { id: "firm", name: "Firm", note: "extra neck support" },
  { id: "feather", name: "Feather", note: "classic, airy" },
] as const;

export const PillowMenuRow = React.forwardRef<HTMLDivElement, PillowMenuRowProps>(
  function PillowMenuRow(
    { className, defaultPillow = "firm", onChange, ...props },
    ref
  ) {
    const [pillow, setPillow] = React.useState(defaultPillow);
    const current = PILLOWS.find((p) => p.id === pillow) ?? PILLOWS[1];

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Pillow menu</p>
        <div role="radiogroup" aria-label="Pillow choice" className="mt-2 flex gap-2">
          {PILLOWS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={p.id === pillow}
              onClick={() => {
                setPillow(p.id);
                onChange?.(p.id);
              }}
              className={cn(
                "flex-1 rounded-md border px-2 py-1.5 text-xs font-medium",
                p.id === pillow
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-transparent text-muted-foreground"
              )}
            >
              {p.name}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current.name}: {current.note}. On your bed tonight.
        </p>
      </div>
    );
  }
);

export default PillowMenuRow;
