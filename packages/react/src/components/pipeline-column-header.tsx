"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PipelineColumnHeaderProps {
  title: string;
  count: number;
  /** Optional cap; the header says "at limit" when reached. */
  limit?: number;
  collapsed?: boolean;
  onToggle?: () => void;
  onAdd?: () => void;
  className?: string;
}

/** Heading for a hiring stage column with candidate count. Collapse and add buttons are optional. */
function PipelineColumnHeader({ title, count, limit, collapsed = false, onToggle, onAdd, className }: PipelineColumnHeaderProps) {
  const full = limit !== undefined && count >= limit;
  return (
    <div className={cn("flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-1 text-card-foreground", className)}>
      <h3 className="flex-1 text-sm font-semibold text-foreground">{title}</h3>
      <span className={cn("rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums", full ? "text-warning" : "text-muted-foreground")} aria-label={`${count} candidate${count === 1 ? "" : "s"}${limit !== undefined ? ` of ${limit}` : ""}${full ? ", at limit" : ""}`}>{count}{limit !== undefined ? `/${limit}` : ""}{full ? " full" : ""}</span>
      {onAdd && <button type="button" aria-label={`Add candidate to ${title}`} onClick={onAdd} className="min-h-11 min-w-11 rounded-lg text-muted-foreground transition-transform hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">+</button>}
      {onToggle && <button type="button" aria-expanded={!collapsed} aria-label={`${collapsed ? "Expand" : "Collapse"} ${title}`} onClick={onToggle} className="min-h-11 min-w-11 rounded-lg text-muted-foreground transition-transform hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{collapsed ? "\u25b8" : "\u25be"}</button>}
    </div>
  );
}

export { PipelineColumnHeader };
