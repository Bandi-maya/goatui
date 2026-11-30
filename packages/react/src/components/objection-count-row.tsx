"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ObjectionCountRowProps extends Base {
  /** Number of objections. */
  objections: number;
  /** Number of comments in support. */
  support: number;
}

/** Objection count row. Shows objections and comments in support as given. */
export const ObjectionCountRow = React.forwardRef<HTMLDivElement, ObjectionCountRowProps>(({ objections, support, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 text-sm font-semibold text-foreground">{label ?? "Comments received"}</p>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted tabular-nums">{objections} {objections === 1 ? "objection" : "objections"}</span>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted tabular-nums">{support} in support</span>
    </div>
  );
});
ObjectionCountRow.displayName = "ObjectionCountRow";
