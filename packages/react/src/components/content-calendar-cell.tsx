"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ContentCalendarStatus = "idea" | "draft" | "scheduled" | "published";

export interface ContentCalendarCellProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "children"> {
  /** Day of month. */
  day: number;
  items?: { id: string; title: string; status: ContentCalendarStatus }[];
  today?: boolean;
  outsideMonth?: boolean;
  selected?: boolean;
  /** Items shown before the +N more line. */
  maxVisible?: number;
}

const DOT: Record<ContentCalendarStatus, string> = { idea: "bg-muted-foreground", draft: "bg-warning", scheduled: "bg-primary", published: "bg-success" };

/** One day cell of a content calendar. Shows item titles with a status dot. */
export const ContentCalendarCell = React.forwardRef<HTMLButtonElement, ContentCalendarCellProps>(({ day, items = [], today, outsideMonth, selected, maxVisible = 2, className, ...props }, ref) => {
  const shown = items.slice(0, maxVisible);
  const more = items.length - shown.length;
  return (
    <button ref={ref} type="button" aria-pressed={selected} aria-label={`Day ${day}, ${items.length} ${items.length === 1 ? "item" : "items"}${today ? ", today" : ""}`} className={cn("box-border grid h-24 w-full min-w-0 appearance-none content-start gap-1 overflow-hidden rounded-lg border bg-card p-1.5 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selected ? "border-primary" : "border-border", outsideMonth && "opacity-50", className)} {...props}>
      <span className={cn("grid size-5 place-items-center rounded-full text-[11px] font-semibold tabular-nums", today ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>{day}</span>
      {shown.map((i) => (
        <span key={i.id} className="flex min-w-0 items-center gap-1 text-[11px] text-foreground"><span className={cn("size-1.5 shrink-0 rounded-full", DOT[i.status])} aria-hidden="true" /><span className="truncate">{i.title}</span><span className="sr-only">, {i.status}</span></span>
      ))}
      {more > 0 && <span className="text-[11px] text-muted-foreground">+{more} more</span>}
    </button>
  );
});
ContentCalendarCell.displayName = "ContentCalendarCell";
