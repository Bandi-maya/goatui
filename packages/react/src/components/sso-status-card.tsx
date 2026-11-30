"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgShieldCheck, OgX } from "./org-extras-shared";

export interface SsoStatusCardProps {
  provider?: string;
  status?: "connected" | "action-needed" | "disconnected";
  domain?: string;
  /** Last successful SSO sign-in. */
  lastSignIn?: string;
  onConfigure?: () => void;
  onDisable?: () => void;
  className?: string;
}

const STATUS_LABEL: Record<string, string> = {
  connected: "Connected",
  "action-needed": "Action needed",
  disconnected: "Disconnected",
};

const SsoStatusCard = React.forwardRef<HTMLDivElement, SsoStatusCardProps>(
  (
    {
      provider = "Okta SAML",
      status = "connected",
      domain = "acme.dev",
      lastSignIn = "Today, 09:14 IST",
      onConfigure,
      onDisable,
      className,
    },
    ref,
  ) => (
    <div ref={ref} className={cn("flex items-start gap-3 rounded-xl border border-border bg-card p-4", className)}>
      <span className={cn("mt-0.5 shrink-0", status === "connected" ? "text-primary" : "text-muted-foreground")}>
        {status === "connected" ? <OgShieldCheck /> : <OgX />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-foreground">{provider}</h3>
          <span
            data-testid="sso-status"
            data-status={status}
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
              status === "connected" ? "bg-primary/10 text-primary" : status === "action-needed" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground",
            )}
          >
            {STATUS_LABEL[status]}
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          {status === "connected"
            ? `Domain ${domain} - last sign-in ${lastSignIn}`
            : status === "action-needed"
              ? "Certificate expires soon. Update it to avoid sign-in failures."
              : "Single sign-on is not configured for this workspace."}
        </p>
        <div className="mt-2.5 flex gap-2">
          {onConfigure ? (
            <button type="button" onClick={onConfigure} className="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent">
              {status === "connected" ? "Manage" : "Configure"}
            </button>
          ) : null}
          {status === "connected" && onDisable ? (
            <button type="button" onClick={onDisable} className="rounded-md px-2.5 py-1 text-xs font-medium text-destructive hover:bg-destructive/10">
              Disable
            </button>
          ) : null}
        </div>
      </div>
    </div>
  ),
);
SsoStatusCard.displayName = "SsoStatusCard";
export { SsoStatusCard };
