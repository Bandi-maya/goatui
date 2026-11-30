"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ListingChecklistRowProps extends Base {
  item: string;
  /** What is needed, one line. */
  hint?: string;
  done: boolean;
  onDoneChange?: (done: boolean) => void;
}

/** Store listing checklist row. A checkbox when onDoneChange is set, otherwise a written state. */
export const ListingChecklistRow = React.forwardRef<HTMLDivElement, ListingChecklistRowProps>(({ item, hint, done, onDoneChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    {onDoneChange && <input type="checkbox" checked={done} onChange={(e) => onDoneChange(e.target.checked)} aria-label={`${item}, done`} className="m-0 h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className={cn("m-0 truncate text-sm font-semibold", done ? "text-muted-foreground" : "text-foreground")}>{label ?? item}</p>{hint && <p className="m-0 truncate text-xs text-muted-foreground">{hint}</p>}</div>
    <span className="shrink-0 text-xs font-semibold text-foreground">{done ? "Done" : "To do"}</span>
  </div>
));
ListingChecklistRow.displayName = "ListingChecklistRow";
