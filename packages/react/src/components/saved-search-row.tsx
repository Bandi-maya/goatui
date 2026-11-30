"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsBookmark, DsX } from "./discovery-shared";

export interface SavedSearchRowProps {
  name?: string;
  query?: string;
  filtersSummary?: string;
  /** Whether a new-results alert is on. */
  alertOn?: boolean;
  onToggleAlert?: (on: boolean) => void;
  onRun?: () => void;
  onDelete?: () => void;
  className?: string;
}

const SavedSearchRow = React.forwardRef<HTMLDivElement, SavedSearchRowProps>(
  (
    {
      name = "Dashboard components",
      query = "dashboard chart",
      filtersSummary = "Components - Updated this month",
      alertOn = false,
      onToggleAlert,
      onRun,
      onDelete,
      className,
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn("flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5", className)}
    >
      <span className="shrink-0 text-muted-foreground"><DsBookmark /></span>
      <div className="min-w-0 flex-1">
        <button type="button" onClick={onRun} className="block truncate text-left text-sm font-medium text-foreground hover:underline">
          {name}
        </button>
        <p className="truncate text-[11px] text-muted-foreground">
          "{query}"{filtersSummary ? ` - ${filtersSummary}` : ""}
        </p>
      </div>
      {onToggleAlert ? (
        <button
          type="button"
          role="switch"
          aria-checked={alertOn}
          aria-label={`Alerts for ${name}`}
          onClick={() => onToggleAlert(!alertOn)}
          className={cn(
            "relative w-8 shrink-0 rounded-full transition-colors",
            alertOn ? "bg-primary" : "bg-muted",
          )}
          style={{ height: 18 }}
        >
          <span
            className={cn(
              "absolute top-0.5 h-3.5 w-3.5 rounded-full bg-background shadow transition-all",
              alertOn ? "left-4" : "left-0.5",
            )}
            style={{ height: 14, width: 14 }}
          />
        </button>
      ) : null}
      {onDelete ? (
        <button
          type="button"
          aria-label={`Delete saved search ${name}`}
          onClick={onDelete}
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <DsX width={12} height={12} />
        </button>
      ) : null}
    </div>
  ),
);
SavedSearchRow.displayName = "SavedSearchRow";
export { SavedSearchRow };
