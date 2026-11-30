"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DownloadIcon } from "../lib/icons";

/** Auto-download rule: which show, wifi-only, episodes to keep. */
export interface AutoDownloadRuleCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  show?: string;
  keepCount?: number;
  wifiOnly?: boolean;
  defaultOn?: boolean;
  onChange?: (on: boolean) => void;
}

export const AutoDownloadRuleCard = React.forwardRef<HTMLDivElement, AutoDownloadRuleCardProps>(
  function AutoDownloadRuleCard(
    {
      className,
      show = "Builder's Diary",
      keepCount = 3,
      wifiOnly = true,
      defaultOn = true,
      onChange,
      ...props
    },
    ref
  ) {
    const [on, setOn] = React.useState(defaultOn);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
          aria-hidden="true"
        >
          <DownloadIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">Auto-download {show}</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            Keep latest {keepCount} episodes{wifiOnly ? " · wifi only" : ""}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={`Auto-download ${show}`}
          onClick={() => {
            const next = !on;
            setOn(next);
            onChange?.(next);
          }}
          className={cn(
            "relative h-6 w-11 shrink-0 rounded-full transition-colors",
            on ? "bg-primary" : "bg-border"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-all",
              on ? "left-[22px]" : "left-0.5"
            )}
          />
        </button>
      </div>
    );
  }
);

export default AutoDownloadRuleCard;
