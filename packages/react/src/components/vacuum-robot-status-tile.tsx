"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Robot vacuum mid-clean: coverage progress, bin and tank levels, one tap back to dock. */
export interface VacuumRobotStatusTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDock"> {
  name?: string;
  roomLabel?: string;
  progress?: number;
  binLevel?: number;
  tankLevel?: number;
  onDock?: () => void;
}

export const VacuumRobotStatusTile = React.forwardRef<
  HTMLDivElement,
  VacuumRobotStatusTileProps
>(function VacuumRobotStatusTile(
  {
    className,
    name = "Chintu",
    roomLabel = "Living room + kitchen",
    progress = 68,
    binLevel = 70,
    tankLevel = 40,
    onDock,
    ...props
  },
  ref
) {
  const [docking, setDocking] = React.useState(false);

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
        <p className="truncate text-sm font-medium text-foreground">{name}</p>
        <span
          role="status"
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
            docking ? "bg-primary/10 text-primary" : "bg-success/10 text-success"
          )}
        >
          {docking ? "Returning to dock" : `Cleaning, ${progress}%`}
        </span>
      </div>
      <p className="mt-0.5 truncate text-xs text-muted-foreground">{roomLabel}</p>
      <div
        role="progressbar"
        aria-valuenow={docking ? 100 : progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Cleaning coverage"
        className="mt-3 h-2 overflow-hidden rounded-full bg-border"
      >
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${docking ? 100 : progress}%` }}
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs",
            binLevel >= 70 ? "bg-warning/10 text-warning" : "bg-border text-muted-foreground"
          )}
        >
          Bin {binLevel}%
        </span>
        <span className="rounded-full bg-border px-2 py-0.5 text-xs text-muted-foreground">
          Mop tank {tankLevel}%
        </span>
      </div>
      <button
        type="button"
        disabled={docking}
        onClick={() => {
          setDocking(true);
          onDock?.();
        }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-60"
      >
        {docking ? (
          <>
            <CheckIcon className="h-3 w-3" /> Heading home
          </>
        ) : (
          "Return to dock"
        )}
      </button>
    </div>
  );
});

export default VacuumRobotStatusTile;
