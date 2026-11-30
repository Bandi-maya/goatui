"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RolloutHaltToggleRowProps extends Base {
  halted: boolean;
  onHaltedChange: (halted: boolean) => void;
  /** What happens, one line. */
  hint?: string;
}

/** Switch to halt a staged rollout. The state is written: "Rollout running" or "Rollout halted". */
export const RolloutHaltToggleRow = React.forwardRef<HTMLDivElement, RolloutHaltToggleRowProps>(({ halted, onHaltedChange, hint, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? "Halt rollout"}</p><p className="m-0 truncate text-xs text-muted-foreground">{halted ? "Rollout halted" : "Rollout running"}{hint ? ` \u00b7 ${hint}` : ""}</p></div>
    <button type="button" role="switch" aria-checked={halted} aria-label={label ?? "Halt rollout"} onClick={() => onHaltedChange(!halted)} className={cn("relative h-6 w-11 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", halted ? "bg-destructive" : "bg-muted")}><span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-transform motion-reduce:transition-none", halted ? "translate-x-[22px]" : "translate-x-0.5")} /></button>
  </div>
));
RolloutHaltToggleRow.displayName = "RolloutHaltToggleRow";
