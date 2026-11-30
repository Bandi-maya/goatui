"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StLock } from "./states-shared";

export interface PermissionDeniedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  code?: string;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const PermissionDeniedCard = React.forwardRef<HTMLDivElement, PermissionDeniedCardProps>(
  (
    {
      code = "403",
      title = "Access restricted",
      description = "You do not have permission to view this resource. Ask an admin to grant access.",
      actionLabel = "Request access",
      onAction,
      className,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex items-start gap-4 rounded-xl border border-border bg-card p-5", className)}
      {...props}
    >
      <span className="rounded-lg bg-muted p-2.5 text-muted-foreground"><StLock width={20} height={20} /></span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{code}</p>
        <h3 className="mt-0.5 text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        {onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  ),
);
PermissionDeniedCard.displayName = "PermissionDeniedCard";
export { PermissionDeniedCard };
