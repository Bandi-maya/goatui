"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BroadbandOption {
  kind: string;
  speed: string;
}

/** Broadband the address can get. */
export interface BroadbandOptionsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: BroadbandOption[];
  note?: string;
}

const DEFAULT_OPTIONS: BroadbandOption[] = [
  { kind: "Full fibre", speed: "up to 900 Mb" },
  { kind: "Part fibre", speed: "up to 67 Mb" },
  { kind: "Cable", speed: "up to 500 Mb" },
];

export const BroadbandOptionsRow = React.forwardRef<HTMLDivElement, BroadbandOptionsRowProps>(
  function BroadbandOptionsRow(
    {
      className,
      options = DEFAULT_OPTIONS,
      note = "Checked against the postcode this week.",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Broadband at this address</p>
        <div className="mt-2 space-y-1.5">
          {options.map((option) => (
            <button
              key={option.kind}
              type="button"
              aria-pressed={picked === option.kind}
              onClick={() => setPicked(option.kind)}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === option.kind ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              <span>{option.kind}</span>
              <span className={cn("tabular-nums", picked === option.kind ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {option.speed}
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? `${picked} is available here, ${options.find((option) => option.kind === picked)?.speed}. ${note}`
            : `Tap a connection type for its speed. ${note}`}
        </p>
      </div>
    );
  }
);

export default BroadbandOptionsRow;
