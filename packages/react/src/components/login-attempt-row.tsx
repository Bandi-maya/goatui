"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuAlert } from "./auth-extras-shared";

export interface LoginAttemptRowProps {
  device?: string;
  location?: string;
  when?: string;
  ip?: string;
  onConfirmMe?: () => void;
  onSecureAccount?: () => void;
  className?: string;
}

const LoginAttemptRow = React.forwardRef<HTMLDivElement, LoginAttemptRowProps>(
  (
    {
      device = "Chrome on Windows",
      location = "Mumbai, India",
      when = "Today, 14:32 IST",
      ip = "103.42.10.87",
      onConfirmMe,
      onSecureAccount,
      className,
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3", className)}
    >
      <span className="mt-0.5 shrink-0 text-muted-foreground"><AuAlert /></span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-foreground">New sign-in attempt</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          {device} - {location} - {when} - IP {ip}
        </p>
        <div className="mt-2 flex items-center gap-3 text-xs">
          {onConfirmMe ? (
            <button type="button" onClick={onConfirmMe} className="font-medium text-foreground underline underline-offset-2 hover:opacity-80">
              This was me
            </button>
          ) : null}
          {onSecureAccount ? (
            <button type="button" onClick={onSecureAccount} className="font-medium text-destructive underline underline-offset-2 hover:opacity-80">
              Secure my account
            </button>
          ) : null}
        </div>
      </div>
    </div>
  ),
);
LoginAttemptRow.displayName = "LoginAttemptRow";
export { LoginAttemptRow };
