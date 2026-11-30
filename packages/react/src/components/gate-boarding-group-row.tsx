"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GateBoardingGroupRowProps extends Base {
  group: string;
  boarding: "notYet" | "boarding" | "closed";
}

/** Boarding group row. Says Not yet, Boarding or Closed. */
export const GateBoardingGroupRow = React.forwardRef<HTMLDivElement, GateBoardingGroupRowProps>(({ group, boarding, className, label, ...props }, ref) => {
  const names = { notYet: "Not yet", boarding: "Boarding", closed: "Closed" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Boarding group"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{`Group ${group}`}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", boarding === "boarding" ? "bg-success/15" : "bg-muted")}>{names[boarding]}</span>
    </div>
  );
});
GateBoardingGroupRow.displayName = "GateBoardingGroupRow";
