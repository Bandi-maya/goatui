"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PlantTrimNoteRowProps extends Base {
  plant: string;
  note: string;
  /** True when a trim is due. */
  due: boolean;
  /** Last trim date text. */
  lastTrim?: string;
}

/** Plant trimming note. Says Trim due or Trimmed. */
export const PlantTrimNoteRow = React.forwardRef<HTMLDivElement, PlantTrimNoteRowProps>(({ plant, note, due, lastTrim, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? plant}</p>
      <p className="m-0 break-words text-xs text-muted-foreground">{note}{lastTrim ? ` \u00b7 last trim ${lastTrim}` : ""}</p>
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", due ? "bg-warning/20" : "bg-muted")}>{due ? "Trim due" : "Trimmed"}</span>
  </div>
));
PlantTrimNoteRow.displayName = "PlantTrimNoteRow";
