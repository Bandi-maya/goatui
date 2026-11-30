"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SavedReportRowProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  owner: string;
  /** Text such as "Edited 2h ago". */
  updated: string;
  starred?: boolean;
  shared?: boolean;
  onOpen?: () => void;
  onToggleStar?: () => void;
}

/** Saved report row with a star toggle and an Open action. */
export const SavedReportRow = React.forwardRef<HTMLDivElement, SavedReportRowProps>(({ title, owner, updated, starred, shared, onOpen, onToggleStar, className, label, ...props }, ref) => (
  <div ref={ref} role="listitem" aria-label={label ?? title} className={cn("box-border flex w-full items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <button type="button" aria-pressed={!!starred} aria-label={starred ? `Unstar ${title}` : `Star ${title}`} onClick={onToggleStar} className={cn("size-7 shrink-0 appearance-none rounded-md border-0 bg-transparent p-0 text-base hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", starred ? "text-warning" : "text-muted-foreground")}><span aria-hidden="true">{starred ? "★" : "☆"}</span></button>
    <div className="grid min-w-0 flex-1 gap-0.5"><span className="truncate text-sm font-semibold text-foreground">{title}</span><span className="truncate text-xs text-muted-foreground">{owner}, {updated}</span></div>
    {shared && <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">Shared</span>}
    {onOpen && <button type="button" onClick={onOpen} className="h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0">Open</button>}
  </div>
));
SavedReportRow.displayName = "SavedReportRow";
