"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** One commute leg and its rain chance. */
export interface CommuteLeg {
  label: string;
  rainPct: number;
}

/** Will it rain on your commute? Both legs, one umbrella verdict. */
export interface CommuteRainAlertRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  legs?: CommuteLeg[];
  onSelect?: (leg: CommuteLeg) => void;
}

const DEFAULT_LEGS: CommuteLeg[] = [
  { label: "8:30 AM", rainPct: 60 },
  { label: "6:00 PM", rainPct: 10 },
];

export const CommuteRainAlertRow = React.forwardRef<HTMLDivElement, CommuteRainAlertRowProps>(
  function CommuteRainAlertRow(
    { className, legs = DEFAULT_LEGS, onSelect, ...props },
    ref
  ) {
    const wettest = legs.reduce((a, b) => (b.rainPct > a.rainPct ? b : a), legs[0]);
    const umbrella = wettest.rainPct >= 50;
    const [selected, setSelected] = React.useState(wettest.label);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Commute check</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              umbrella ? "bg-primary/10 text-primary" : "bg-success/10 text-success"
            )}
          >
            {umbrella ? "Pack the umbrella" : "Leave the umbrella"}
          </span>
        </div>
        <div className="mt-2 flex gap-2">
          {legs.map((leg) => (
            <button
              key={leg.label}
              type="button"
              aria-pressed={leg.label === selected}
              onClick={() => {
                setSelected(leg.label);
                onSelect?.(leg);
              }}
              className={cn(
                "flex-1 rounded-md border px-2 py-1.5 text-center",
                leg.label === selected
                  ? "border-primary bg-primary/5"
                  : "border-border bg-transparent"
              )}
            >
              <span className="block text-xs text-muted-foreground">{leg.label}</span>
              <span
                className={cn(
                  "block text-sm font-semibold tabular-nums",
                  leg.rainPct >= 50 ? "text-primary" : "text-foreground"
                )}
              >
                {leg.rainPct}%
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {selected}: {legs.find((l) => l.label === selected)?.rainPct}% rain
          {(legs.find((l) => l.label === selected)?.rainPct ?? 0) >= 50
            ? " - take the umbrella."
            : " - a light jacket is enough."}
        </p>
      </div>
    );
  }
);

export default CommuteRainAlertRow;
