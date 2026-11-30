"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface PresetSaveCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  /** Preset name. */
  title?: string;
  /** Saved settings summary, e.g. "Warm filter, +12 contrast". */
  summary?: string;
  previewUrl?: string;
  onApply?: () => void;
  onDelete?: () => void;
}

/** Preset save card: a saved edit preset with apply and delete. */
export const PresetSaveCard = React.forwardRef<HTMLDivElement, PresetSaveCardProps>(function PresetSaveCard(
  { className, title, summary, previewUrl, onApply, onDelete, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-3.5 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-3">
        {previewUrl ? <img alt="" src={previewUrl} className="size-11 shrink-0 rounded-md bg-muted object-cover" /> : <span aria-hidden="true" className="size-11 shrink-0 rounded-md bg-muted" />}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{title}</p>
          {summary && <p className="truncate text-xs text-muted-foreground">{summary}</p>}
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        {onApply && (
          <button type="button" onClick={onApply} className={cn("flex-1 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none", FOCUS_RING)}>
            Apply
          </button>
        )}
        {onDelete && (
          <button type="button" onClick={onDelete} className={cn("rounded-md px-3 py-1.5 text-xs font-medium text-destructive transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none", FOCUS_RING)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
});
