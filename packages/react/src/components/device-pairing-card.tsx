"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pair a new device with its setup code. */
export interface DevicePairingCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPair"> {
  deviceType?: string;
  onPair?: (code: string) => void;
}

export const DevicePairingCard = React.forwardRef<HTMLDivElement, DevicePairingCardProps>(
  function DevicePairingCard(
    { className, deviceType = "smart plug", onPair, ...props },
    ref
  ) {
    const [code, setCode] = React.useState("");
    const [paired, setPaired] = React.useState(false);
    const ready = /^\d{6}$/.test(code);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Add a device</h4>
        {paired ? (
          <p role="status" className="mt-2 text-sm text-success">
            Paired. Your {deviceType} will appear in the room you picked.
          </p>
        ) : (
          <>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Enter the 6-digit code on the {deviceType}.
            </p>
            <input
              aria-label="Device setup code"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              placeholder="000000"
              className="mt-2.5 w-full rounded-md border border-border bg-transparent px-3 py-2 text-center text-lg tracking-[0.5em] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary tabular-nums"
            />
            <button
              type="button"
              disabled={!ready}
              onClick={() => {
                setPaired(true);
                onPair?.(code);
              }}
              className="mt-2.5 w-full rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"
            >
              Pair device
            </button>
          </>
        )}
      </div>
    );
  }
);

export default DevicePairingCard;
