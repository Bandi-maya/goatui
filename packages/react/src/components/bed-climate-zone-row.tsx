"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

export interface BedZone {
  name: string;
  sleeper: string;
  tempC: number;
}

const DEFAULT_ZONES: BedZone[] = [
  { name: "Left", sleeper: "Meera", tempC: 30 },
  { name: "Right", sleeper: "Dev", tempC: 28 },
];

const MIN_C = 25;
const MAX_C = 35;

/** Two-zone bed climate: each side gets its own temperature stepper. */
export interface BedClimateZoneRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  zones?: BedZone[];
  onChange?: (zone: BedZone, tempC: number) => void;
}

export const BedClimateZoneRow = React.forwardRef<HTMLDivElement, BedClimateZoneRowProps>(
  function BedClimateZoneRow(
    { className, zones = DEFAULT_ZONES, onChange, ...props },
    ref
  ) {
    const [temps, setTemps] = React.useState<Record<string, number>>({});

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Bed climate</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {zones.map((zone) => {
            const temp = temps[zone.name] ?? zone.tempC;
            return (
              <div
                key={zone.name}
                className="rounded-md border border-border bg-background p-2.5 text-center"
              >
                <p className="truncate text-xs font-medium text-foreground">
                  {zone.name} · {zone.sleeper}
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-foreground">{temp}°</p>
                <div className="mt-1.5 flex justify-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Cool ${zone.name} side`}
                    disabled={temp <= MIN_C}
                    onClick={() => {
                      const next = Math.max(MIN_C, temp - 1);
                      setTemps((m) => ({ ...m, [zone.name]: next }));
                      onChange?.(zone, next);
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground disabled:opacity-40"
                  >
                    <MinusIcon className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Warm ${zone.name} side`}
                    disabled={temp >= MAX_C}
                    onClick={() => {
                      const next = Math.min(MAX_C, temp + 1);
                      setTemps((m) => ({ ...m, [zone.name]: next }));
                      onChange?.(zone, next);
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground disabled:opacity-40"
                  >
                    <PlusIcon className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

export default BedClimateZoneRow;
