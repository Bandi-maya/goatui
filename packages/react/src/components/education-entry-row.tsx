"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface EducationEntryRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  school: string;
  degree: string;
  start?: string;
  end?: string;
  detail?: string;
  onEdit?: () => void;
  onRemove?: () => void;
}

/** Education entry with school, degree and years. */
export const EducationEntryRow = React.forwardRef<HTMLDivElement, EducationEntryRowProps>(({ school, degree, start, end, detail, onEdit, onRemove, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-start gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden">
      <p className="m-0 truncate text-sm font-bold text-foreground">{school}</p>
      <p className="m-0 truncate text-xs text-foreground">{degree}</p>
      {(start || end) && <p className="m-0 text-xs tabular-nums text-muted-foreground">{[start, end].filter(Boolean).join(" - ")}</p>}
      {detail && <p className="m-0 mt-1 text-xs text-muted-foreground">{detail}</p>}
    </div>
    {onEdit && <button type="button" onClick={onEdit} aria-label={label ?? `Edit ${degree} at ${school}`} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}
    {onRemove && <button type="button" onClick={onRemove} aria-label={`Remove ${degree} at ${school}`} className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-transform hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00D7"}</button>}
  </div>
));
EducationEntryRow.displayName = "EducationEntryRow";
