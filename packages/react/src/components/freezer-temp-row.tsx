"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TempZone {
  id: string;
  zone: string;
  tempLabel: string;
  safe: boolean;
}

/** Fridge and freezer temps, logged for the health file. */
export interface FreezerTempRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onLog"> {
  zones?: TempZone[];
  onLog?: () => void;
}

const DEFAULT_ZONES: TempZone[] = [
  { id: "fridge", zone: "Fridge", tempLabel: "3.2 C", safe: true },
  { id: "freezer", zone: "Freezer", tempLabel: "-18 C", safe: true },
  { id: "warm", zone: "Warming box", tempLabel: "63 C", safe: true },
];

export const FreezerTempRow = React.forwardRef<HTMLDivElement, FreezerTempRowProps>(
  function FreezerTempRow({ className, zones = DEFAULT_ZONES, onLog, ...props }, ref) {
    const [logged, setLogged] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Cold chain check</p>
        <ul className="mt-2 space-y-1.5">
          {zones.map((z) => (
            <li key={z.id} className="flex items-center justify-between gap-2 text-xs">
              <span className="text-foreground">{z.zone}</span>
              <span className="flex items-center gap-1.5 tabular-nums">
                <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", z.safe ? "bg-success" : "bg-destructive")} />
                <span className="text-muted-foreground">
                  {z.tempLabel}, {z.safe ? "safe" : "act now"}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setLogged(true);
            onLog?.();
          }}
          disabled={logged}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {logged ? "Logged for today" : "Log these temps"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {logged
            ? "In the health file with a timestamp."
            : "Twice a day keeps the inspector happy."}
        </p>
      </div>
    );
  }
);

export default FreezerTempRow;
