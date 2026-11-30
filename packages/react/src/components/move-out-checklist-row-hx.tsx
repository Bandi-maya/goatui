"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MoveOutChecklistRowPropsHx extends Base {
  steps: { label: string; done: boolean }[];
}

/** Move out checklist row. Each step says Done or To do. */
export const MoveOutChecklistRowHx = React.forwardRef<HTMLDivElement, MoveOutChecklistRowPropsHx>(({ steps, className, label, ...props }, ref) => {
  const done = steps.filter((s) => s.done).length;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Move out"} · {done} of {steps.length} done</p>
      <ul className="m-0 mt-1 list-none p-0">
        {steps.map((s) => <li key={s.label} className="flex items-center gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{s.label}</span><span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", s.done ? "bg-success/15" : "bg-muted")}>{s.done ? "Done" : "To do"}</span></li>)}
      </ul>
    </div>
  );
});
MoveOutChecklistRowHx.displayName = "MoveOutChecklistRowHx";
