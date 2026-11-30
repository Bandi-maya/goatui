"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LoafDoughProofRowProps extends Base {
  stage: "mixing" | "proofing" | "ready";
}

/** Dough proof row. Says Mixing, Proofing or Ready. */
export const LoafDoughProofRow = React.forwardRef<HTMLDivElement, LoafDoughProofRowProps>(({ stage, className, label, ...props }, ref) => {
  const names = { mixing: "Mixing", proofing: "Proofing", ready: "Ready" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Dough"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{"Dough stage"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", stage === "ready" ? "bg-success/15" : "bg-muted")}>{names[stage]}</span>
    </div>
  );
});
LoafDoughProofRow.displayName = "LoafDoughProofRow";
