"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OfflineAreaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  area: string;
  /** Size text, for example 180 MB. */
  size: string;
  state: "not-saved" | "downloading" | "saved" | "update";
  /** Download progress 0 to 100, used while downloading. */
  progress?: number;
  onDownload?: () => void;
  onCancel?: () => void;
  onRemove?: () => void;
  onUpdate?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const B = "min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold";

/** An offline map area. Name and size, a state in words (Not saved, Downloading with percent, Saved, Update available), a progress line while downloading, and the one button that fits the state. */
const OfflineAreaRow = React.forwardRef<HTMLDivElement, OfflineAreaRowProps>(({ area, size, state, progress = 0, onDownload, onCancel, onRemove, onUpdate, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-center gap-3">
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{area}</p><p className="text-xs text-muted-foreground">{size}, {state === "not-saved" ? "Not saved" : state === "downloading" ? `Downloading ${Math.round(progress)}%` : state === "saved" ? "Saved on this phone" : "Update available"}</p></div>
      {state === "not-saved" && <button type="button" onClick={onDownload} aria-label={`Download ${area}`} className={cn(B, "bg-foreground text-background", focus)}>Download</button>}
      {state === "downloading" && <button type="button" onClick={onCancel} aria-label={`Cancel download of ${area}`} className={cn(B, "text-foreground", focus)}>Cancel</button>}
      {state === "saved" && <button type="button" onClick={onRemove} aria-label={`Remove ${area}`} className={cn(B, "text-foreground", focus)}>Remove</button>}
      {state === "update" && <button type="button" onClick={onUpdate} aria-label={`Update ${area}`} className={cn(B, "bg-foreground text-background", focus)}>Update</button>}
    </div>
    {state === "downloading" && <div role="progressbar" aria-label={`Downloading ${area}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} className="mt-2 h-1.5 overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${progress}%` }} /></div>}
  </div>
));
OfflineAreaRow.displayName = "OfflineAreaRow";

export { OfflineAreaRow };
