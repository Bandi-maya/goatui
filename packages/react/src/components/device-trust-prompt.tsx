"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuGlobe, AuPhone, AuShield } from "./auth-extras-shared";

export interface DeviceTrustPromptProps {
  deviceName?: string;
  browser?: string;
  os?: string;
  location?: string;
  onTrust?: () => void;
  onDeny?: () => void;
  onNotNow?: () => void;
  className?: string;
}

const DeviceTrustPrompt = React.forwardRef<HTMLDivElement, DeviceTrustPromptProps>(
  (
    {
      deviceName = "Pixel 8 Pro",
      browser = "Chrome",
      os = "Android",
      location = "Hyderabad, India",
      onTrust,
      onDeny,
      onNotNow,
      className,
    },
    ref,
  ) => (
    <div ref={ref} className={cn("rounded-xl border border-border bg-card p-5", className)}>
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-muted p-2.5 text-foreground"><AuShield width={20} height={20} /></span>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Trust this device?</h3>
          <p className="text-xs text-muted-foreground">You will skip verification codes on it for 30 days.</p>
        </div>
      </div>
      <dl className="mt-4 flex flex-col gap-1.5 rounded-lg bg-muted/50 px-3 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <AuPhone width={12} height={12} className="text-muted-foreground" />
          <dt className="text-muted-foreground">Device:</dt>
          <dd className="text-foreground">{deviceName} - {browser} on {os}</dd>
        </div>
        <div className="flex items-center gap-2">
          <AuGlobe width={12} height={12} className="text-muted-foreground" />
          <dt className="text-muted-foreground">Location:</dt>
          <dd className="text-foreground">{location}</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-center gap-2">
        {onTrust ? (
          <button type="button" onClick={onTrust} className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90">
            Trust device
          </button>
        ) : null}
        {onDeny ? (
          <button type="button" onClick={onDeny} className="rounded-md border border-border px-3 py-1.5 text-xs text-foreground hover:bg-accent">
            Don't trust
          </button>
        ) : null}
        {onNotNow ? (
          <button type="button" onClick={onNotNow} className="ml-auto text-xs text-muted-foreground hover:text-foreground">
            Not now
          </button>
        ) : null}
      </div>
    </div>
  ),
);
DeviceTrustPrompt.displayName = "DeviceTrustPrompt";
export { DeviceTrustPrompt };
