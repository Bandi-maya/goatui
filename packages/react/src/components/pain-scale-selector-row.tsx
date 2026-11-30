"use client";

import * as React from "react";
import { cn } from "../lib/utils";

function toneFor(value: number): "success" | "warning" | "destructive" {
  if (value <= 3) return "success";
  if (value <= 6) return "warning";
  return "destructive";
}

function labelFor(value: number): string {
  if (value === 0) return "No pain";
  if (value <= 3) return "Mild pain";
  if (value <= 6) return "Moderate pain";
  return "Severe pain";
}

/** 0-10 pain scale for the daily check-in, one tap to log. */
export interface PainScaleSelectorRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  contextLabel?: string;
  defaultValue?: number;
  onChange?: (value: number) => void;
}

export const PainScaleSelectorRow = React.forwardRef<HTMLDivElement, PainScaleSelectorRowProps>(
  function PainScaleSelectorRow(
    {
      className,
      contextLabel = "Knee pain after the morning walk",
      defaultValue = 4,
      onChange,
      ...props
    },
    ref
  ) {
    const [value, setValue] = React.useState(defaultValue);
    const tone = toneFor(value);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="truncate text-sm font-medium text-foreground">{contextLabel}</p>
        <div role="radiogroup" aria-label="Pain level from 0 to 10" className="mt-3 flex gap-1">
          {Array.from({ length: 11 }, (_, n) => {
            const t = toneFor(n);
            const selected = n === value;
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`Pain ${n} out of 10`}
                onClick={() => {
                  setValue(n);
                  onChange?.(n);
                }}
                className={cn(
                  "flex h-8 min-w-0 flex-1 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors",
                  selected
                    ? t === "success"
                      ? "border-success bg-success text-success-foreground"
                      : t === "warning"
                        ? "border-warning bg-warning text-warning-foreground"
                        : "border-destructive bg-destructive text-destructive-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/50"
                )}
              >
                {n}
              </button>
            );
          })}
        </div>
        <p
          className={cn(
            "mt-2 text-xs font-medium",
            tone === "success"
              ? "text-success"
              : tone === "warning"
                ? "text-warning"
                : "text-destructive"
          )}
          aria-live="polite"
        >
          {value}/10 · {labelFor(value)}
        </p>
      </div>
    );
  }
);

export default PainScaleSelectorRow;
