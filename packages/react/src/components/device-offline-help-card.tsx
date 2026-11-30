"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { RefreshIcon, SpinnerIcon, WifiOffIcon } from "../lib/icons";

export type OfflineStatus = "offline" | "checking" | "failed";

export interface DeviceOfflineHelpCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  device?: string;
  lastSeenLabel?: string;
  status?: OfflineStatus;
  steps?: string[];
  onRetry?: () => void;
  onContactSupport?: () => void;
}

const DEFAULT_STEPS = [
  "Check the device is plugged in and powered.",
  "Move it closer to your Wi-Fi router or hub.",
  "Power the device off, wait 10 seconds, then on again.",
];

const DeviceOfflineHelpCard = React.forwardRef<HTMLDivElement, DeviceOfflineHelpCardProps>(
  ({ device = "Kitchen speaker", lastSeenLabel = "Last seen 2h ago", status = "offline", steps = DEFAULT_STEPS, onRetry, onContactSupport, className, ...props }, ref) => {
    const checking = status === "checking";

    return (
      <div
        ref={ref}
        role="alert"
        className={cn("w-full max-w-[340px] rounded-2xl border border-warning/40 bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning/15 text-warning">
            <WifiOffIcon className="h-4.5 w-4.5" />
          </span>
          <span>
            <span className="block text-sm font-semibold">{device} is offline</span>
            <span className="text-[11px] text-muted-foreground">{lastSeenLabel}</span>
          </span>
        </div>
        <ol className="mt-3 space-y-2">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-2 text-xs text-muted-foreground">
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-foreground">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        {status === "failed" && (
          <p className="mt-3 rounded-xl bg-destructive/10 px-3 py-2 text-[11px] text-destructive">
            Still offline after retry. It may need a factory reset.
          </p>
        )}
        <div className="mt-3 flex gap-2">
          <Button size="sm" className="flex-1" disabled={checking} onClick={onRetry}>
            {checking ? <SpinnerIcon className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <RefreshIcon className="mr-1.5 h-3.5 w-3.5" />}
            {checking ? "Checking..." : "Retry connection"}
          </Button>
          {status === "failed" && (
            <Button size="sm" variant="outline" onClick={onContactSupport}>
              Support
            </Button>
          )}
        </div>
      </div>
    );
  }
);
DeviceOfflineHelpCard.displayName = "DeviceOfflineHelpCard";

export { DeviceOfflineHelpCard };
