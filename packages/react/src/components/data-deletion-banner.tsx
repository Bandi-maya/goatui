"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvTrash, PvUndo } from "./privacy-shared";

export interface DataDeletionBannerProps {
  /** When deletion takes effect. */
  scheduledFor?: string;
  /** Undo window text. */
  undoWindow?: string;
  onUndo?: () => void;
  onLearnMore?: () => void;
  className?: string;
}

const DataDeletionBanner = React.forwardRef<HTMLDivElement, DataDeletionBannerProps>(
  (
    {
      scheduledFor = "Dec 29, 2026",
      undoWindow = "30 days",
      onUndo,
      onLearnMore,
      className,
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/5 px-4 py-3", className)}
    >
      <span className="mt-0.5 shrink-0 text-destructive"><PvTrash /></span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-foreground">Data deletion scheduled for {scheduledFor}</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          Your account data will be permanently erased. You can undo this within {undoWindow}.
        </p>
        <div className="mt-2 flex items-center gap-3 text-xs">
          {onUndo ? (
            <button
              type="button"
              onClick={onUndo}
              className="flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-medium text-foreground hover:bg-accent"
            >
              <PvUndo width={11} height={11} /> Undo deletion
            </button>
          ) : null}
          {onLearnMore ? (
            <button type="button" onClick={onLearnMore} className="text-muted-foreground underline underline-offset-2 hover:text-foreground">
              What gets deleted?
            </button>
          ) : null}
        </div>
      </div>
    </div>
  ),
);
DataDeletionBanner.displayName = "DataDeletionBanner";
export { DataDeletionBanner };
