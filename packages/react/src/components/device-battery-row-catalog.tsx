"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeviceBatteryCatalog {
  id: string;
  name: string;
  room: string;
  pct: number;
}

const DEFAULT_DEVICES: DeviceBatteryCatalog[] = [
  { id: "d1", name: "Hallway motion sensor", room: "Upstairs", pct: 62 },
  { id: "d2", name: "Kitchen leak sensor", room: "Kitchen", pct: 18 },
  { id: "d3", name: "Front door lock", room: "Entrance", pct: 7 },
];

const tone = (pct: number) =>
  pct <= 10 ? "text-destructive" : pct <= 25 ? "text-warning" : "text-success";

const barTone = (pct: number) =>
  pct <= 10 ? "bg-destructive" : pct <= 25 ? "bg-warning" : "bg-success";

/** Battery levels for battery-powered devices, low levels flagged. */
export interface DeviceBatteryRowPropsCatalog
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReplace"> {
  devices?: DeviceBatteryCatalog[];
  lowThreshold?: number;
  onReplace?: (id: string) => void;
}

export const DeviceBatteryRowCatalog = React.forwardRef<HTMLDivElement, DeviceBatteryRowPropsCatalog>(
  function DeviceBatteryRowCatalog(
    { className, devices = DEFAULT_DEVICES, lowThreshold = 25, onReplace, ...props },
    ref
  ) {
    const lowCount = devices.filter((d) => d.pct <= lowThreshold).length;
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">Device batteries</h4>
          <span className={cn("text-xs tabular-nums", lowCount > 0 ? "text-warning" : "text-muted-foreground")}>
            {lowCount > 0 ? `${lowCount} low` : "all healthy"}
          </span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {devices.map((d) => (
            <li key={d.id} className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{d.name}</p>
                <p className="text-xs text-muted-foreground">{d.room}</p>
              </div>
              <span
                role="progressbar"
                aria-valuenow={d.pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${d.name} battery`}
                className="h-1.5 w-16 shrink-0 rounded-full bg-border"
              >
                <span className={cn("block h-full rounded-full", barTone(d.pct))} style={{ width: `${d.pct}%` }} />
              </span>
              <span className={cn("w-9 shrink-0 text-right text-xs font-medium tabular-nums", tone(d.pct))}>
                {d.pct}%
              </span>
              {d.pct <= lowThreshold && (
                <button
                  type="button"
                  onClick={() => onReplace?.(d.id)}
                  className="shrink-0 rounded-full border border-border bg-transparent px-2 py-0.5 text-[10px] font-medium text-foreground"
                >
                  Replace
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default DeviceBatteryRowCatalog;
