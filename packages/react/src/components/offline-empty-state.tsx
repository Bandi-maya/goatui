"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EmptyStateWorker as EmptyState, type EmptyStatePropsWorker as EmptyStateProps } from "./empty-state-worker";

/** Migration of gallery EmptyV13 (Alerts): offline state with retry. */
export const OfflineEmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(function OfflineEmptyState(
  { title = "You're offline", message = "Check your connection and try again.", actionLabel = "Retry", className, ...props }, ref
) {
  return (
    <EmptyState
      ref={ref}
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-8">
          <line x1="2" x2="22" y1="2" y2="22" /><path d="M8.5 16.5a5 5 0 0 1 7 0" /><path d="M2 8.82a15 15 0 0 1 4.17-2.65" /><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" /><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" /><path d="M5 13a10 10 0 0 1 5.24-2.76" /><line x1="12" x2="12.01" y1="20" y2="20" />
        </svg>
      }
      title={title}
      message={message}
      actionLabel={actionLabel}
      className={className}
      {...props}
    />
  );
});
