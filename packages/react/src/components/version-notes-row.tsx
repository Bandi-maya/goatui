"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface VersionNotesRowProps extends Base {
  /** Version name, for example "2.4.0". */
  version: string;
  /** Version code, for example 118. */
  code: number;
  /** Release notes. */
  notes?: string;
  /** Date text passed in. */
  date?: string;
}

/** Version row with name, build code, date and release notes. */
export const VersionNotesRow = React.forwardRef<HTMLDivElement, VersionNotesRowProps>(({ version, code, notes, date, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="flex items-baseline justify-between gap-2"><p className="m-0 text-sm font-bold tabular-nums text-foreground">{label ?? version} <span className="text-xs font-medium text-muted-foreground">build {code}</span></p>{date && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span>}</div>
    {notes && <p className="m-0 mt-1 text-xs text-muted-foreground">{notes}</p>}
  </div>
));
VersionNotesRow.displayName = "VersionNotesRow";
