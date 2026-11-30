"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface RoutineBuilderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  /** Exercise name. */
  name?: string;
  /** Prescription, e.g. "3 x 10". */
  prescription?: string;
  /** Rest between sets, e.g. "90 s". */
  rest?: string;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onRemove?: () => void;
}

/** Routine builder row: one exercise in a routine with reorder and remove controls. */
export const RoutineBuilderRow = React.forwardRef<HTMLDivElement, RoutineBuilderRowProps>(function RoutineBuilderRow(
  { className, name, prescription, rest, onMoveUp, onMoveDown, onRemove, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 rounded-lg border border-border bg-card p-2.5 text-card-foreground", className)} {...props}>
      <div className="flex shrink-0 flex-col">
        <button type="button" aria-label={`Move ${name ?? "exercise"} up`} onClick={onMoveUp} disabled={!onMoveUp} className={cn("rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 7.5 6 4l3.5 3.5" /></svg>
        </button>
        <button type="button" aria-label={`Move ${name ?? "exercise"} down`} onClick={onMoveDown} disabled={!onMoveDown} className={cn("rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5L9.5 4.5" /></svg>
        </button>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{name}</p>
        <p className="text-xs tabular-nums text-muted-foreground">
          {prescription}
          {prescription && rest && " · "}
          {rest && `rest ${rest}`}
        </p>
      </div>
      {onRemove && (
        <button type="button" aria-label={`Remove ${name ?? "exercise"}`} onClick={onRemove} className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive motion-reduce:transition-none", FOCUS_RING)}>
          <XSmallIcon size={11} />
        </button>
      )}
    </div>
  );
});
