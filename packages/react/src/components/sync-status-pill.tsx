"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type SyncState = "synced" | "syncing" | "offline" | "error";

export interface SyncStatusPillProps extends Omit<LoaderBaseProps, "children"> {
  state: SyncState;
  /** Changes waiting to sync while offline. */
  pending?: number;
  /** Text such as "Saved 2m ago". Shown when synced. */
  lastSaved?: string;
  onRetry?: () => void;
}

const DOT = { synced: "bg-success", syncing: "bg-primary animate-pulse motion-reduce:animate-none", offline: "bg-warning", error: "bg-destructive" } as const;

/** Small pill for save and connection status. Announces changes politely. */
export const SyncStatusPill = React.forwardRef<HTMLDivElement, SyncStatusPillProps>(({ state, pending = 0, lastSaved, onRetry, className, label, ...props }, ref) => {
  const text = state === "synced" ? lastSaved ?? "Saved" : state === "syncing" ? "Saving" : state === "offline" ? `Offline${pending > 0 ? `, ${pending} ${pending === 1 ? "change" : "changes"} waiting` : ""}` : "Could not save";
  return (
    <div ref={ref} role="status" aria-live="polite" aria-label={label} className={cn("box-border inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground", className)} {...props}>
      <span aria-hidden="true" className={cn("size-2 rounded-full", DOT[state])} />{text}
      {state === "error" && onRetry && <button type="button" onClick={onRetry} className="appearance-none rounded border-0 bg-transparent p-0 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Retry</button>}
    </div>
  );
});
SyncStatusPill.displayName = "SyncStatusPill";
