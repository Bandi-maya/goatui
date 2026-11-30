"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PressroomSolventCanRowProps extends Base {
  /** Solvent can text, as given. */
  solvent: string;
  /** Whether capped. */
  capped: boolean;
}

/** Solvent can row. Says Capped or Uncapped. */
export const PressroomSolventCanRow = React.forwardRef<HTMLDivElement, PressroomSolventCanRowProps>(({ solvent, capped, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Solvent can"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{solvent}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", capped ? "bg-success/15" : "bg-muted")}>{capped ? "Capped" : "Uncapped"}</span>
    </div>
  );
});
PressroomSolventCanRow.displayName = "PressroomSolventCanRow";
