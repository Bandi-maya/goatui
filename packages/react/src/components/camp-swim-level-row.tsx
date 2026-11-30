"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CampSwimLevelRowProps extends Base {
  level: "beginner" | "improver" | "confident";
  /** Child name. */
  child?: string;
}

/** Swim level row. Says Beginner, Improver or Confident swimmer. */
export const CampSwimLevelRow = React.forwardRef<HTMLDivElement, CampSwimLevelRowProps>(({ level, child, className, label, ...props }, ref) => {
  const names = { beginner: "Beginner", improver: "Improver", confident: "Confident swimmer" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Swim level"}</p>
        {child && <p className="m-0 break-words text-xs text-muted-foreground">{child}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", level === "confident" ? "bg-success/15" : level === "improver" ? "bg-primary/10" : "bg-muted")}>{names[level]}</span>
    </div>
  );
});
CampSwimLevelRow.displayName = "CampSwimLevelRow";
