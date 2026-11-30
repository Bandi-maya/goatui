"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const DEVICES = [
  { id: "ereader", name: "E-reader", note: "preloaded with your holds" },
  { id: "hotspot", name: "Wi-Fi hotspot", note: "10 GB a month" },
] as const;

/** Borrow hardware too: an e-reader or a hotspot, two weeks at a time. */
export interface DeviceLoanRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onBorrow"> {
  dueLabel?: string;
  onBorrow?: (deviceId: string) => void;
}

export const DeviceLoanRow = React.forwardRef<HTMLDivElement, DeviceLoanRowProps>(
  function DeviceLoanRow(
    { className, dueLabel = "due Dec 19", onBorrow, ...props },
    ref
  ) {
    const [borrowed, setBorrowed] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Borrow a device</p>
        <div className="mt-2 space-y-1.5">
          {DEVICES.map((d) => (
            <div key={d.id} className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-medium text-foreground">{d.name}</p>
                <p className="text-[11px] text-muted-foreground">{d.note}</p>
              </div>
              <button
                type="button"
                aria-pressed={borrowed === d.id}
                onClick={() => {
                  setBorrowed(borrowed === d.id ? null : d.id);
                  onBorrow?.(d.id);
                }}
                className={cn(
                  "shrink-0 rounded-md px-2 py-1 text-[11px] font-medium",
                  borrowed === d.id
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-transparent text-foreground"
                )}
              >
                {borrowed === d.id ? "Borrowed" : "Borrow"}
              </button>
            </div>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {borrowed
            ? `${DEVICES.find((d) => d.id === borrowed)?.name} is yours until ${dueLabel}.`
            : "Two-week loans, one device at a time."}
        </p>
      </div>
    );
  }
);

export default DeviceLoanRow;
