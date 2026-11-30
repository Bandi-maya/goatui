"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ProvenanceRecordRowProps extends Base {
  /** Owner or source, for example "Private collection, Lyon". */
  owner: string;
  /** Years text, for example "1962 to 1998". */
  years: string;
  /** True when documents back this entry. */
  documented: boolean;
}

/** Provenance record row. Says Documented or Undocumented. */
export const ProvenanceRecordRow = React.forwardRef<HTMLDivElement, ProvenanceRecordRowProps>(({ owner, years, documented, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? owner}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{years}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", documented ? "bg-success/15" : "bg-muted")}>{documented ? "Documented" : "Undocumented"}</span>
    </div>
  );
});
ProvenanceRecordRow.displayName = "ProvenanceRecordRow";
