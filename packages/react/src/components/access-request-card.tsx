"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type GrantLevel = "Viewer" | "Commenter" | "Editor";

export interface AccessRequest {
  id: string;
  name: string;
  email: string;
  resource: string;
  reason?: string;
  requested: string;
}

export interface AccessRequestCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  request?: AccessRequest;
  levels?: GrantLevel[];
  onGrant?: (id: AccessRequest["id"], level: GrantLevel) => void;
  onDecline?: (id: AccessRequest["id"]) => void;
}

const DEFAULT_REQUEST: AccessRequest = {
  id: "r-1",
  name: "Priya Nair",
  email: "priya@partner.example",
  resource: "Q4 launch deck",
  reason: "Need to review the launch numbers before Friday.",
  requested: "2h ago",
};

const DEFAULT_LEVELS: GrantLevel[] = ["Viewer", "Commenter", "Editor"];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const AccessRequestCard = React.forwardRef<HTMLDivElement, AccessRequestCardProps>(
  (
    {
      className,
      request = DEFAULT_REQUEST,
      levels = DEFAULT_LEVELS,
      onGrant,
      onDecline,
      ...props
    },
    ref
  ) => {
    const [level, setLevel] = React.useState<GrantLevel>(levels[0]);
    const [decided, setDecided] = React.useState<"granted" | "declined" | null>(null);
    if (decided) {
      return (
        <div
          ref={ref}
          className={cn(
            "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
            "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
            className
          )}
          {...props}
        >
          <p className="font-serif text-lg text-foreground">
            {decided === "granted" ? "Access granted" : "Request declined"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {decided === "granted"
              ? `${request.name} can now open ${request.resource} as ${level}.`
              : `${request.name} was not given access to ${request.resource}.`}
          </p>
        </div>
      );
    }
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
            aria-hidden
          >
            {initials(request.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {request.name} <span className="font-normal text-muted-foreground">requests access</span>
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              {request.email} · {request.requested}
            </p>
          </div>
        </div>
        <p className="mt-3 rounded-md bg-muted p-2.5 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{request.resource}</span>
          {request.reason ? <> - {request.reason}</> : null}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            aria-label="Access level to grant"
            value={level}
            onChange={(e) => setLevel(e.target.value as GrantLevel)}
            className="rounded-md border border-border bg-background px-1.5 py-1.5 text-xs text-foreground"
          >
            {levels.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              setDecided("granted");
              onGrant?.(request.id, level);
            }}
            className="rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Grant access
          </button>
          <button
            type="button"
            onClick={() => {
              setDecided("declined");
              onDecline?.(request.id);
            }}
            className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            Decline
          </button>
        </div>
      </div>
    );
  }
);
AccessRequestCard.displayName = "AccessRequestCard";

export { AccessRequestCard };
