"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgMail, OgRefresh, OgX } from "./org-extras-shared";

export interface PendingInviteRowProps {
  email?: string;
  role?: string;
  sentAgo?: string;
  onResend?: () => void;
  onRevoke?: () => void;
  resending?: boolean;
  className?: string;
}

const PendingInviteRow = React.forwardRef<HTMLDivElement, PendingInviteRowProps>(
  (
    { email = "priya@acme.dev", role = "Member", sentAgo = "3d ago", onResend, onRevoke, resending = false, className },
    ref,
  ) => (
    <div ref={ref} className={cn("flex items-center gap-3 rounded-lg border border-dashed border-border px-3 py-2.5", className)}>
      <span className="shrink-0 text-muted-foreground"><OgMail /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-foreground">{email}</p>
        <p className="text-[11px] text-muted-foreground">
          Invited as {role} - sent {sentAgo}
          <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold">Pending</span>
        </p>
      </div>
      {onResend ? (
        <button
          type="button"
          onClick={onResend}
          disabled={resending}
          className="flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent disabled:opacity-50"
        >
          <OgRefresh width={11} height={11} className={resending ? "animate-spin" : undefined} />
          {resending ? "Sending..." : "Resend"}
        </button>
      ) : null}
      {onRevoke ? (
        <button
          type="button"
          onClick={onRevoke}
          className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-destructive hover:bg-destructive/10"
        >
          Revoke
        </button>
      ) : null}
    </div>
  ),
);
PendingInviteRow.displayName = "PendingInviteRow";
export { PendingInviteRow };
