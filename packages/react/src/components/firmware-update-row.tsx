"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, RefreshIcon } from "../lib/icons";

/** Pending firmware update with version jump and update action. */
export interface FirmwareUpdateRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onUpdate"> {
  device?: string;
  fromVersion?: string;
  toVersion?: string;
  sizeLabel?: string;
  onUpdate?: () => void;
}

export const FirmwareUpdateRow = React.forwardRef<HTMLDivElement, FirmwareUpdateRowProps>(
  function FirmwareUpdateRow(
    {
      className,
      device = "Living room thermostat",
      fromVersion = "2.4.1",
      toVersion = "2.5.0",
      sizeLabel = "18 MB",
      onUpdate,
      ...props
    },
    ref
  ) {
    const [state, setState] = React.useState<"idle" | "updating" | "done">("idle");

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
            state === "done" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
          )}
          aria-hidden="true"
        >
          {state === "done" ? <CheckIcon className="h-4 w-4" /> : <RefreshIcon className={cn("h-4 w-4", state === "updating" && "animate-spin")} />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{device}</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {state === "done"
              ? `Updated to v${toVersion}`
              : state === "updating"
                ? `Installing v${toVersion}...`
                : `v${fromVersion} -> v${toVersion} · ${sizeLabel}`}
          </p>
        </div>
        {state === "idle" && (
          <button
            type="button"
            onClick={() => {
              setState("updating");
              onUpdate?.();
              setTimeout(() => setState("done"), 1200);
            }}
            className="shrink-0 rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Update
          </button>
        )}
        {state === "done" && (
          <span role="status" className="shrink-0 text-xs font-medium text-success">Done</span>
        )}
      </div>
    );
  }
);

export default FirmwareUpdateRow;
