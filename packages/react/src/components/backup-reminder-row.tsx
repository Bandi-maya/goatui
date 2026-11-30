"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BackupReminderRowProps extends Base {
  /** True once the customer confirmed a backup. */
  backedUp: boolean;
  /** Last backup text, for example "Mar 1". */
  lastBackup?: string;
  onConfirm?: () => void;
}

/** Data backup reminder before a repair. Says Backed up or Not backed up. */
export const BackupReminderRow = React.forwardRef<HTMLDivElement, BackupReminderRowProps>(({ backedUp, lastBackup, onConfirm, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Back up before repair"}</p>
      <p className="m-0 text-xs text-muted-foreground">{lastBackup ? `Last backup ${lastBackup}` : "No backup on record"}</p>
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", backedUp ? "bg-success/15" : "bg-warning/20")}>{backedUp ? "Backed up" : "Not backed up"}</span>
    {onConfirm && !backedUp && <button type="button" onClick={onConfirm} aria-label="Confirm backup done" className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Done</button>}
  </div>
));
BackupReminderRow.displayName = "BackupReminderRow";
