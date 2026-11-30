"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EmptyStateWorker as EmptyState, type EmptyStatePropsWorker as EmptyStateProps } from "./empty-state-worker";

/** Migration of gallery EmptyV11 (Alerts): quiet inbox-zero empty state. */
export const EmptyInboxCard = React.forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyInboxCard(
  { title = "You're all caught up", message = "No unread notifications right now.", className, ...props }, ref
) {
  return (
    <EmptyState
      ref={ref}
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-8">
          <path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        </svg>
      }
      title={title}
      message={message}
      className={className}
      {...props}
    />
  );
});
