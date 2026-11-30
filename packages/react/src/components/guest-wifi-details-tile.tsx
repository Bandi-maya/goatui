"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The two things every guest asks for on arrival. */
export interface GuestWifiDetailsTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  networkName?: string;
  password?: string;
  onCopy?: () => void;
}

export const GuestWifiDetailsTile = React.forwardRef<HTMLDivElement, GuestWifiDetailsTileProps>(
  function GuestWifiDetailsTile(
    {
      className,
      networkName = "SampleLoft_5G",
      password = "harbour-light-22",
      onCopy,
      ...props
    },
    ref
  ) {
    const [shown, setShown] = React.useState(false);
    const [copied, setCopied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Guest wifi</p>
        <div className="mt-2 space-y-1 rounded-md bg-muted px-2 py-1.5 text-xs tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Network</span>
            <span className="font-medium text-foreground">{networkName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Password</span>
            <span className="font-medium text-foreground">{shown ? password : "••••••••••"}</span>
          </div>
        </div>
        <div className="mt-3 flex gap-1.5">
          <button
            type="button"
            aria-pressed={shown}
            onClick={() => setShown(!shown)}
            className="rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
          >
            {shown ? "Hide" : "Show"}
          </button>
          <button
            type="button"
            onClick={() => {
              try {
                void navigator.clipboard?.writeText(password);
              } catch {
                /* clipboard unavailable */
              }
              setCopied(true);
              onCopy?.();
            }}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            {copied ? "Copied" : "Copy password"}
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {copied
            ? "Copied. Paste it into your reply or the welcome note."
            : "Also printed on the card by the door."}
        </p>
      </div>
    );
  }
);

export default GuestWifiDetailsTile;
