"use client";

import * as React from "react";
import { Bar, card, smallBtn } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface SyncProgressToastProps {
  /** Items synced so far. */
  done: number;
  total: number;
  /** Set when sync failed. Shows the message and a Retry button. */
  error?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  className?: string;
}

/** Sync toast: progress while syncing, a done state at 100%, and an error with Retry. */
function SyncProgressToast({ done, total, error, onRetry, onDismiss, className }: SyncProgressToastProps) {
  const complete = !error && done >= total;
  return (
    <div role={error ? "alert" : "status"} className={cn(card, "flex w-full max-w-sm items-center gap-3 shadow-lg", className)}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{error ? "Sync failed" : complete ? "All changes synced" : "Syncing changes"}</p>
        {error ? <p className="text-xs text-destructive">{error}</p> : <><Bar value={done} max={total} tone={complete ? "ok" : "info"} label="Sync progress" className="mt-2" /><p className="mt-1 text-xs text-muted-foreground tabular-nums">{done} of {total}</p></>}
      </div>
      {error && onRetry && <button type="button" className={smallBtn} onClick={onRetry}>Retry</button>}
      {(error || complete) && onDismiss && <button type="button" aria-label="Dismiss" className={smallBtn} onClick={onDismiss}>&times;</button>}
    </div>
  );
}

export { SyncProgressToast };
