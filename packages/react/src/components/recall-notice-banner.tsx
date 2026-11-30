"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XSmallIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface RecallNoticeBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  /** Recall campaign reference. */
  reference?: string;
  severity?: "safety" | "service";
  onSchedule?: () => void;
  onDismiss?: () => void;
}

/** Recall notice banner: safety recall with campaign reference and schedule action. */
export const RecallNoticeBanner = React.forwardRef<HTMLDivElement, RecallNoticeBannerProps>(function RecallNoticeBanner(
  { className, title = "Safety recall: brake booster", description = "Your VIN is affected. The repair is free and takes about 2 hours.", reference = "RC-2026-118", severity = "safety", onSchedule, onDismiss, ...props }, ref
) {
  return (
    <div
      ref={ref}
      role="alert"
      className={cn(
        "flex w-full items-start gap-3 rounded-xl border p-3.5",
        severity === "safety" ? "border-destructive/40 bg-destructive/10" : "border-warning/40 bg-warning/10",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-bold", severity === "safety" ? "bg-destructive text-destructive-foreground" : "bg-warning text-warning-foreground")}>!</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-0.5 break-words text-xs text-muted-foreground">{description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{reference}</span>
          {onSchedule && (
            <button type="button" onClick={onSchedule} className={cn("rounded-lg bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
              Schedule free repair
            </button>
          )}
        </div>
      </div>
      {onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Dismiss recall notice" className={cn("shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground", FOCUS_RING)}>
          <XSmallIcon size={12} />
        </button>
      )}
    </div>
  );
});
