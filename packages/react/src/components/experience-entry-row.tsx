"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ExperienceEntryRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  role: string;
  company: string;
  /** For example "Jan 2021". */
  start: string;
  /** Leave empty with current for "Present". */
  end?: string;
  current?: boolean;
  location?: string;
  summary?: string;
  onEdit?: () => void;
  onRemove?: () => void;
}

/** Job entry with role, company and a date range. */
export const ExperienceEntryRow = React.forwardRef<HTMLDivElement, ExperienceEntryRowProps>(({ role, company, start, end, current, location, summary, onEdit, onRemove, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-start gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden">
      <p className="m-0 truncate text-sm font-bold text-foreground">{role}</p>
      <p className="m-0 truncate text-xs text-foreground">{company}{location && <span className="text-muted-foreground">{" \u00b7 "}{location}</span>}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{start} - {current ? "Present" : end}</p>
      {summary && <p className="m-0 mt-1 text-xs text-foreground">{summary}</p>}
    </div>
    {onEdit && <button type="button" onClick={onEdit} aria-label={label ?? `Edit ${role} at ${company}`} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}
    {onRemove && <button type="button" onClick={onRemove} aria-label={`Remove ${role} at ${company}`} className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-transform hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00D7"}</button>}
  </div>
));
ExperienceEntryRow.displayName = "ExperienceEntryRow";
