"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EmptyStateWorker as EmptyState, type EmptyStatePropsWorker as EmptyStateProps } from "./empty-state-worker";
import { LockIcon } from "../lib/select-shared";

/** Migration of gallery EmptyV14 (Alerts): locked/permission-restricted content. */
export const LockedEmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(function LockedEmptyState(
  { title = "This content is locked", message = "You don't have permission to view this yet.", actionLabel = "Request access", className, ...props }, ref
) {
  return (
    <EmptyState
      ref={ref}
      icon={<LockIcon className="size-8" />}
      title={title}
      message={message}
      actionLabel={actionLabel}
      className={className}
      {...props}
    />
  );
});
