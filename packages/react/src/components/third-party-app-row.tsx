"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvPuzzle } from "./privacy-shared";

export interface ThirdPartyAppRowProps {
  appName?: string;
  developer?: string;
  scopesSummary?: string;
  lastUsed?: string;
  onRevoke?: () => void;
  className?: string;
}

const ThirdPartyAppRow = React.forwardRef<HTMLDivElement, ThirdPartyAppRowProps>(
  (
    {
      appName = "Figma",
      developer = "Figma Inc",
      scopesSummary = "Profile, Files",
      lastUsed = "yesterday",
      onRevoke,
      className,
    },
    ref,
  ) => (
    <div ref={ref} className={cn("flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5", className)}>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
        <PvPuzzle width={15} height={15} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{appName}</p>
        <p className="truncate text-[11px] text-muted-foreground">
          {developer} - {scopesSummary} - used {lastUsed}
        </p>
      </div>
      {onRevoke ? (
        <button
          type="button"
          onClick={onRevoke}
          className="shrink-0 rounded-md px-2.5 py-1 text-xs font-medium text-destructive hover:bg-destructive/10"
        >
          Revoke access
        </button>
      ) : null}
    </div>
  ),
);
ThirdPartyAppRow.displayName = "ThirdPartyAppRow";
export { ThirdPartyAppRow };
